import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { psbConfig, psbWaves } from "@/db/schema";
import { normalizeWaNumber } from "@/lib/admin-helpers";
import { recordAuditLog } from "@/lib/audit";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import { getClientIp } from "@/lib/auth/rate-limit";
import { CACHE_TAGS, invalidateContent } from "@/lib/cache";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

const waveSchema = z.object({
  id: z.string().trim().min(1).max(64),
  nama: z.string().trim().min(1).max(80),
  daftarMulai: z.string().regex(isoDateRegex, "Format tanggal harus YYYY-MM-DD"),
  daftarSelesai: z
    .string()
    .regex(isoDateRegex, "Format tanggal harus YYYY-MM-DD"),
  tes: z.string().regex(isoDateRegex, "Format tanggal harus YYYY-MM-DD"),
  pengumuman: z.string().regex(isoDateRegex, "Format tanggal harus YYYY-MM-DD"),
  daftarUlang: z
    .object({
      mulai: z.string().regex(isoDateRegex),
      selesai: z.string().regex(isoDateRegex),
    })
    .nullable(),
});

const psbPayloadSchema = z.object({
  academicYear: z.string().trim().min(4).max(32),
  portalUrl: z.string().trim().url("URL portal tidak valid"),
  formUrl: z.string().trim().url("URL formulir tidak valid"),
  statusUrl: z.string().trim().url("URL status tidak valid"),
  paymentInfo: z.object({
    registrationFee: z.number().int().nonnegative(),
    bank: z.string().trim().min(1).max(100),
    accountNumber: z.string().trim().min(4).max(40),
    accountHolder: z.string().trim().min(1).max(120),
    confirmationName: z.string().trim().min(1).max(120),
    confirmationPhone: z.string().trim().min(6).max(40),
    confirmationWaNumber: z.string().trim().min(8).max(32),
  }),
  offlineRegistration: z.object({
    days: z.string().trim().min(1).max(100),
    hours: z.string().trim().min(1).max(100),
    location: z.string().trim().min(1).max(160),
    secretariat: z.string().trim().min(1).max(200),
    note: z.string().trim().min(1).max(300),
  }),
  transferStudentInfo: z.object({
    title: z.string().trim().min(1).max(120),
    instruction: z.string().trim().min(1).max(400),
  }),
  requirements: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(200),
        detail: z.string().trim().max(200).optional(),
        category: z.enum(["dokumen", "portal"]),
      }),
    )
    .min(1),
  steps: z
    .array(
      z.object({
        stepNumber: z.number().int().positive(),
        title: z.string().trim().min(1).max(120),
        description: z.string().trim().min(1).max(400),
      }),
    )
    .min(1),
  waves: z.array(waveSchema).min(1),
});

export async function PUT(request: NextRequest) {
  const auth = await authorizeAdmin("psb:schedule");
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const data = psbPayloadSchema.parse(body);

    const db = getDb();
    const existingRows = await db.select().from(psbConfig).limit(1);
    const prevConfig = existingRows[0] ?? null;

    const normalizedPayment = {
      ...data.paymentInfo,
      confirmationWaNumber: normalizeWaNumber(
        data.paymentInfo.confirmationWaNumber,
      ),
    };

    await db
      .insert(psbConfig)
      .values({
        id: 1,
        academicYear: data.academicYear,
        portalUrl: data.portalUrl,
        formUrl: data.formUrl,
        statusUrl: data.statusUrl,
        paymentInfoJson: normalizedPayment,
        offlineRegistrationJson: data.offlineRegistration,
        transferStudentJson: data.transferStudentInfo,
        requirementsJson: data.requirements,
        stepsJson: data.steps,
      })
      .onDuplicateKeyUpdate({
        set: {
          academicYear: data.academicYear,
          portalUrl: data.portalUrl,
          formUrl: data.formUrl,
          statusUrl: data.statusUrl,
          paymentInfoJson: normalizedPayment,
          offlineRegistrationJson: data.offlineRegistration,
          transferStudentJson: data.transferStudentInfo,
          requirementsJson: data.requirements,
          stepsJson: data.steps,
        },
      });

    await db.delete(psbWaves);
    await db.insert(psbWaves).values(
      data.waves.map((wave, index) => ({
        id: wave.id,
        nama: wave.nama,
        daftarMulai: wave.daftarMulai,
        daftarSelesai: wave.daftarSelesai,
        tes: wave.tes,
        pengumuman: wave.pengumuman,
        daftarUlangJson: wave.daftarUlang,
        sortOrder: index + 1,
      })),
    );

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "UPDATE_PSB_CONFIG",
      entityType: "psb_config",
      entityId: "1",
      beforeJson: prevConfig
        ? {
            academicYear: prevConfig.academicYear,
            paymentInfo: prevConfig.paymentInfoJson,
          }
        : null,
      afterJson: {
        academicYear: data.academicYear,
        paymentInfo: normalizedPayment,
        wavesCount: data.waves.length,
      },
      ipAddress: getClientIp(request.headers),
    });

    invalidateContent([CACHE_TAGS.psb], ["/", "/psb", "/kontak"]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error);
  }
}
