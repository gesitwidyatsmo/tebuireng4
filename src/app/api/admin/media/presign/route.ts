import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import {
  createPresignedUploadUrl,
  isR2Configured,
  R2_ALLOWED_FOLDERS,
  R2_ALLOWED_MIME_TYPES,
  R2_MAX_FILE_BYTES,
} from "@/lib/r2";

const presignSchema = z.object({
  folder: z.enum(R2_ALLOWED_FOLDERS),
  contentType: z.enum(R2_ALLOWED_MIME_TYPES),
  contentLength: z
    .number()
    .int()
    .positive()
    .max(R2_MAX_FILE_BYTES, "Ukuran file maksimal 2 MB."),
});

export async function POST(request: NextRequest) {
  const auth = await authorizeAdmin("media:upload");
  if (!auth.ok) return auth.response;

  if (!isR2Configured()) {
    return NextResponse.json(
      {
        error:
          "Cloudflare R2 belum dikonfigurasi. Lengkapi R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME, dan R2_PUBLIC_URL di .env.local.",
      },
      { status: 503 },
    );
  }

  try {
    const body = await request.json();
    const parsed = presignSchema.parse(body);

    const result = await createPresignedUploadUrl({
      folder: parsed.folder,
      contentType: parsed.contentType,
      contentLength: parsed.contentLength,
    });

    return NextResponse.json(result);
  } catch (error) {
    return handleAdminApiError(error);
  }
}
