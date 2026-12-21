import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { requireAdminPermission, type AdminSessionUser } from "@/lib/auth/session";
import type { AdminPermission } from "@/lib/auth/roles";

export async function authorizeAdmin(
  permission: AdminPermission,
): Promise<
  | { ok: true; session: AdminSessionUser }
  | { ok: false; response: NextResponse }
> {
  try {
    const session = await requireAdminPermission(permission);
    return { ok: true, session };
  } catch (error) {
    const message = error instanceof Error ? error.message : "UNAUTHORIZED";
    if (message === "FORBIDDEN") {
      return {
        ok: false,
        response: NextResponse.json(
          { error: "Akun Anda tidak memiliki izin untuk aksi ini." },
          { status: 403 },
        ),
      };
    }
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Sesi login tidak valid atau telah berakhir." },
        { status: 401 },
      ),
    };
  }
}

export function handleAdminApiError(error: unknown): NextResponse {
  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        error: "Data input tidak valid.",
        issues: error.issues.map((i) => ({
          path: i.path.join("."),
          message: i.message,
        })),
      },
      { status: 400 },
    );
  }

  console.error("[admin-api]", error);
  return NextResponse.json(
    {
      error:
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan pada server.",
    },
    { status: 500 },
  );
}
