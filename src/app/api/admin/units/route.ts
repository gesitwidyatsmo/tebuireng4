import { eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { educationUnits } from "@/db/schema";
import { recordAuditLog } from "@/lib/audit";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import { getClientIp } from "@/lib/auth/rate-limit";
import { CACHE_TAGS, invalidateContent } from "@/lib/cache";

const verifiableSchema = z
  .object({
    value: z.string().trim().min(1).max(120),
    verified: z.boolean(),
    note: z.string().trim().max(255).optional(),
  })
  .nullable();

const unitUpdateSchema = z.object({
  slug: z.enum(["smpit", "smait", "salaf"]),
  name: z.string().trim().min(2).max(160),
  levelLabel: z.string().trim().min(2).max(120),
  targetAudience: z.string().trim().min(2).max(160),
  tagline: z.string().trim().min(2).max(400),
  summary: z.string().trim().min(2).max(600),
  focus: z.array(z.string().trim().min(1)).min(1),
  curriculumFormal: z.string().trim().min(2).max(600),
  curriculumDiniyah: z.string().trim().min(2).max(600),
  specialNote: z.string().trim().max(400).nullable().optional(),
  legalitas: z.object({
    sk: z.string().trim().max(200).nullable(),
    dpmptsp: z.string().trim().max(200).nullable().optional(),
    npsn: verifiableSchema,
    accreditation: verifiableSchema,
  }),
});

export async function PUT(request: NextRequest) {
  const auth = await authorizeAdmin("units:edit");
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const data = unitUpdateSchema.parse(body);

    const db = getDb();
    const prevRows = await db
      .select()
      .from(educationUnits)
      .where(eq(educationUnits.slug, data.slug))
      .limit(1);

    const prev = prevRows[0];
    if (!prev) {
      return NextResponse.json(
        { error: "Data unit tidak ditemukan." },
        { status: 404 },
      );
    }

    await db
      .update(educationUnits)
      .set({
        name: data.name,
        levelLabel: data.levelLabel,
        targetAudience: data.targetAudience,
        tagline: data.tagline,
        summary: data.summary,
        focusJson: data.focus,
        curriculumFormal: data.curriculumFormal,
        curriculumDiniyah: data.curriculumDiniyah,
        specialNote: data.specialNote ?? null,
        legalitasJson: {
          ...prev.legalitasJson,
          sk: data.legalitas.sk,
          dpmptsp: data.legalitas.dpmptsp ?? null,
          npsn: data.legalitas.npsn,
          accreditation: data.legalitas.accreditation,
        },
      })
      .where(eq(educationUnits.slug, data.slug));

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "UPDATE_UNIT_LEGALITAS",
      entityType: "education_units",
      entityId: data.slug,
      beforeJson: prev.legalitasJson,
      afterJson: data.legalitas,
      ipAddress: getClientIp(request.headers),
    });

    invalidateContent(
      [CACHE_TAGS.units],
      ["/", "/profil", "/profil/legalitas", `/jenjang/${data.slug}`],
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error);
  }
}
