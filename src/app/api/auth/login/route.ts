import { eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getDb, isDatabaseConfigured } from "@/db";
import { users } from "@/db/schema";
import { recordAuditLog } from "@/lib/audit";
import { verifyPassword } from "@/lib/auth/password";
import {
  checkLoginRateLimit,
  clearLoginAttempts,
  getClientIp,
  recordFailedLoginAttempt,
} from "@/lib/auth/rate-limit";
import {
  createAdminSession,
  setAdminSessionCookie,
} from "@/lib/auth/session";

const loginSchema = z.object({
  email: z.string().trim().email("Format email tidak valid."),
  password: z.string().min(1, "Password wajib diisi."),
});

export async function POST(request: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database belum terkonfigurasi di server." },
      { status: 503 },
    );
  }

  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Input tidak valid." },
        { status: 400 },
      );
    }

    const email = parsed.data.email.toLowerCase();
    const ip = getClientIp(request.headers);
    const rateKey = `${ip}|${email}`.slice(0, 191);

    const rate = await checkLoginRateLimit(rateKey);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Terlalu banyak percobaan gagal. Coba lagi dalam ${rate.retryAfterMinutes} menit.`,
        },
        { status: 429 },
      );
    }

    const db = getDb();
    const rows = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    const user = rows[0];
    if (!user || !user.isActive) {
      await recordFailedLoginAttempt(rateKey);
      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 },
      );
    }

    const valid = await verifyPassword(parsed.data.password, user.passwordHash);
    if (!valid) {
      await recordFailedLoginAttempt(rateKey);
      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 },
      );
    }

    await clearLoginAttempts(rateKey);

    const userAgent = request.headers.get("user-agent");
    const { cookieValue, expiresAt } = await createAdminSession({
      userId: user.id,
      ipAddress: ip,
      userAgent,
    });

    await db
      .update(users)
      .set({ lastLoginAt: new Date() })
      .where(eq(users.id, user.id));

    await setAdminSessionCookie(cookieValue, expiresAt);

    await recordAuditLog({
      userId: user.id,
      userEmail: user.email,
      action: "LOGIN",
      entityType: "auth",
      entityId: user.id,
      ipAddress: ip,
    });

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("[auth/login]", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses login." },
      { status: 500 },
    );
  }
}
