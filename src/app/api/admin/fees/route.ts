import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import type { UnitSlug } from "@/data/units";
import { getDb } from "@/db";
import { feeConfig, feeItems } from "@/db/schema";
import { recordAuditLog } from "@/lib/audit";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import { getClientIp } from "@/lib/auth/rate-limit";
import { CACHE_TAGS, invalidateContent } from "@/lib/cache";
import { computeTotalDaftarUlang, formatRupiah } from "@/lib/fees";

const unitSlugSchema = z.enum(["smpit", "smait", "salaf"]);

const feePayloadSchema = z.object({
  biayaPendaftaran: z.number().int().nonnegative(),
  syahriyahPerBulan: z.number().int().nonnegative(),
  syahriyahNote: z.string().trim().min(1).max(400),
  brochureTotal: z.object({
    smpit: z.number().int().nonnegative(),
    smait: z.number().int().nonnegative(),
    salaf: z.number().int().nonnegative(),
  }),
  alumniInternalSmait: z.object({
    amount: z.number().int().nonnegative(),
    verified: z.boolean(),
    note: z.string().trim().min(1).max(300),
  }),
  feeTerms: z.array(z.string().trim().min(1).max(300)).min(1),
  items: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(120),
        amountSmpit: z.number().int().nonnegative().nullable(),
        amountSmait: z.number().int().nonnegative().nullable(),
        amountSalaf: z.number().int().nonnegative().nullable(),
        note: z.string().trim().max(255).nullable().optional(),
        unconfirmedUnits: z.array(unitSlugSchema).nullable().optional(),
      }),
    )
    .min(1),
});

export async function PUT(request: NextRequest) {
  const auth = await authorizeAdmin("psb:fees");
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const data = feePayloadSchema.parse(body);

    const db = getDb();
    const prevRows = await db.select().from(feeConfig).limit(1);

    await db
      .insert(feeConfig)
      .values({
        id: 1,
        biayaPendaftaran: data.biayaPendaftaran,
        syahriyahPerBulan: data.syahriyahPerBulan,
        syahriyahNote: data.syahriyahNote,
        brochureTotalJson: data.brochureTotal,
        alumniInternalJson: data.alumniInternalSmait,
        feeTermsJson: data.feeTerms,
      })
      .onDuplicateKeyUpdate({
        set: {
          biayaPendaftaran: data.biayaPendaftaran,
          syahriyahPerBulan: data.syahriyahPerBulan,
          syahriyahNote: data.syahriyahNote,
          brochureTotalJson: data.brochureTotal,
          alumniInternalJson: data.alumniInternalSmait,
          feeTermsJson: data.feeTerms,
        },
      });

    await db.delete(feeItems);
    await db.insert(feeItems).values(
      data.items.map((item, index) => ({
        label: item.label,
        amountSmpit: item.amountSmpit,
        amountSmait: item.amountSmait,
        amountSalaf: item.amountSalaf,
        note: item.note || null,
        unconfirmedUnitsJson:
          item.unconfirmedUnits && item.unconfirmedUnits.length > 0
            ? item.unconfirmedUnits
            : null,
        sortOrder: index + 1,
      })),
    );

    const mappedItems = data.items.map((item) => {
      const amount: Partial<Record<UnitSlug, number>> = {};
      if (item.amountSmpit !== null) amount.smpit = item.amountSmpit;
      if (item.amountSmait !== null) amount.smait = item.amountSmait;
      if (item.amountSalaf !== null) amount.salaf = item.amountSalaf;
      return {
        label: item.label,
        amount,
      };
    });

    const warnings: string[] = [];
    for (const slug of ["smpit", "smait", "salaf"] as UnitSlug[]) {
      const computed = computeTotalDaftarUlang(
        slug,
        mappedItems,
        data.brochureTotal,
      );
      const brochure = data.brochureTotal[slug];
      if (computed !== brochure) {
        warnings.push(
          `Total hitung ${slug.toUpperCase()} (${formatRupiah(computed)}) berbeda dari total brosur (${formatRupiah(brochure)}).`,
        );
      }
    }

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "UPDATE_FEES",
      entityType: "fee_config",
      entityId: "1",
      beforeJson: prevRows[0] ?? null,
      afterJson: {
        biayaPendaftaran: data.biayaPendaftaran,
        syahriyahPerBulan: data.syahriyahPerBulan,
        itemsCount: data.items.length,
        warnings,
      },
      ipAddress: getClientIp(request.headers),
    });

    invalidateContent(
      [CACHE_TAGS.fees],
      ["/", "/psb", "/jenjang/smpit", "/jenjang/smait", "/jenjang/salaf"],
    );

    return NextResponse.json({ ok: true, warnings });
  } catch (error) {
    return handleAdminApiError(error);
  }
}
