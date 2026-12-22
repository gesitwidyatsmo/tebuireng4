import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import { getClientIp } from "@/lib/auth/rate-limit";
import { recordAuditLog } from "@/lib/audit";
import { deleteR2Object, isR2Configured, isR2UploadKey } from "@/lib/r2";

const deleteMediaSchema = z.object({
  key: z.string().trim().min(1).max(255),
});

/**
 * Hapus objek R2 yatim (mis. hasil upload yang batal/tidak jadi disimpan).
 * Dibatasi hanya untuk key dengan pola folder upload admin yang sah.
 */
export async function POST(request: NextRequest) {
  const auth = await authorizeAdmin("media:upload");
  if (!auth.ok) return auth.response;

  if (!isR2Configured()) {
    return NextResponse.json(
      {
        error:
          "Cloudflare R2 belum dikonfigurasi. Objek tidak dapat dihapus dari R2.",
      },
      { status: 503 },
    );
  }

  try {
    const body = await request.json();
    const parsed = deleteMediaSchema.parse(body);

    if (!isR2UploadKey(parsed.key)) {
      return NextResponse.json(
        {
          error:
            "Key objek R2 tidak valid atau berada di luar folder upload yang diizinkan.",
        },
        { status: 400 },
      );
    }

    await deleteR2Object(parsed.key);

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "DELETE_UNUSED_MEDIA",
      entityType: "r2_objects",
      entityId: parsed.key,
      afterJson: { key: parsed.key },
      ipAddress: getClientIp(request.headers),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error);
  }
}
