import crypto from "node:crypto";
import { desc, eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { users } from "@/db/schema";
import { recordAuditLog } from "@/lib/audit";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import { hashPassword } from "@/lib/auth/password";
import { getClientIp } from "@/lib/auth/rate-limit";

const createUserSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  password: z.string().min(8).max(128),
  role: z.enum(["super_admin", "admin_psb", "admin_humas"]),
});

const patchUserSchema = z.object({
  id: z.string().trim().min(1).max(36),
  role: z.enum(["super_admin", "admin_psb", "admin_humas"]).optional(),
  isActive: z.boolean().optional(),
});

export async function GET() {
  const auth = await authorizeAdmin("users:manage");
  if (!auth.ok) return auth.response;

  try {
    const db = getDb();
    const rows = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
        isActive: users.isActive,
        lastLoginAt: users.lastLoginAt,
        createdAt: users.createdAt,
      })
      .from(users)
      .orderBy(desc(users.createdAt));
    return NextResponse.json({ users: rows });
  } catch (error) {
    return handleAdminApiError(error);
  }
}

export async function POST(request: NextRequest) {
  const auth = await authorizeAdmin("users:manage");
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const data = createUserSchema.parse(body);
    const email = data.email.toLowerCase();

    const db = getDb();
    const existing = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Email tersebut sudah terdaftar." },
        { status: 409 },
      );
    }

    const id = crypto.randomUUID();
    const passwordHash = await hashPassword(data.password);

    await db.insert(users).values({
      id,
      name: data.name,
      email,
      passwordHash,
      role: data.role,
      isActive: true,
    });

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "CREATE_ADMIN_USER",
      entityType: "users",
      entityId: id,
      afterJson: { email, role: data.role },
      ipAddress: getClientIp(request.headers),
    });

    return NextResponse.json({ ok: true, id });
  } catch (error) {
    return handleAdminApiError(error);
  }
}

export async function PATCH(request: NextRequest) {
  const auth = await authorizeAdmin("users:manage");
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const data = patchUserSchema.parse(body);

    if (data.id === auth.session.userId && data.isActive === false) {
      return NextResponse.json(
        { error: "Tidak dapat menonaktifkan akun Anda sendiri." },
        { status: 400 },
      );
    }

    const db = getDb();
    await db
      .update(users)
      .set({
        ...(data.role ? { role: data.role } : {}),
        ...(typeof data.isActive === "boolean"
          ? { isActive: data.isActive }
          : {}),
      })
      .where(eq(users.id, data.id));

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "UPDATE_ADMIN_USER",
      entityType: "users",
      entityId: data.id,
      afterJson: { role: data.role, isActive: data.isActive },
      ipAddress: getClientIp(request.headers),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error);
  }
}
