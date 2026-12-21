import crypto from "node:crypto";
import { and, eq, gt } from "drizzle-orm";
import { cookies } from "next/headers";
import { getDb } from "@/db";
import { sessions, users, type AdminRole } from "@/db/schema";
import { hasPermission, type AdminPermission } from "./roles";

export const ADMIN_SESSION_COOKIE = "t4_admin_session";
const SESSION_TTL_DAYS = 7;

export interface AdminSessionUser {
  sessionId: string;
  userId: string;
  name: string;
  email: string;
  role: AdminRole;
}

function getAuthSecret(): string {
  const secret = process.env.AUTH_SECRET?.trim();
  if (!secret || secret.length < 32) {
    throw new Error(
      "AUTH_SECRET belum diatur atau terlalu pendek (minimal 32 karakter).",
    );
  }
  return secret;
}

export function hashSessionToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

function signTokenId(rawToken: string): string {
  const signature = crypto
    .createHmac("sha256", getAuthSecret())
    .update(rawToken)
    .digest("hex");
  return `${rawToken}.${signature}`;
}

function verifySignedCookieValue(cookieValue: string): string | null {
  const dotIndex = cookieValue.lastIndexOf(".");
  if (dotIndex <= 0) return null;

  const rawToken = cookieValue.slice(0, dotIndex);
  const providedSig = cookieValue.slice(dotIndex + 1);
  if (!rawToken || !providedSig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getAuthSecret())
    .update(rawToken)
    .digest("hex");

  const providedBuf = Buffer.from(providedSig, "hex");
  const expectedBuf = Buffer.from(expectedSig, "hex");
  if (providedBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return null;

  return rawToken;
}

export async function createAdminSession(params: {
  userId: string;
  ipAddress?: string | null;
  userAgent?: string | null;
}): Promise<{ cookieValue: string; expiresAt: Date }> {
  const db = getDb();
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(
    Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000,
  );

  await db.insert(sessions).values({
    id: crypto.randomUUID(),
    userId: params.userId,
    tokenHash,
    expiresAt,
    ipAddress: params.ipAddress ?? null,
    userAgent: params.userAgent?.slice(0, 255) ?? null,
  });

  return {
    cookieValue: signTokenId(rawToken),
    expiresAt,
  };
}

export async function setAdminSessionCookie(
  cookieValue: string,
  expiresAt: Date,
): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, cookieValue, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function getCurrentAdminSession(): Promise<AdminSessionUser | null> {
  const cookieStore = await cookies();
  const rawCookie = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!rawCookie) return null;

  const rawToken = verifySignedCookieValue(rawCookie);
  if (!rawToken) return null;

  const tokenHash = hashSessionToken(rawToken);
  const db = getDb();

  const rows = await db
    .select({
      sessionId: sessions.id,
      userId: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
    })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .where(
      and(
        eq(sessions.tokenHash, tokenHash),
        eq(users.isActive, true),
        gt(sessions.expiresAt, new Date()),
      ),
    )
    .limit(1);

  return rows[0] ?? null;
}

export async function revokeCurrentAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  const rawCookie = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (rawCookie) {
    const rawToken = verifySignedCookieValue(rawCookie);
    if (rawToken) {
      const db = getDb();
      await db
        .delete(sessions)
        .where(eq(sessions.tokenHash, hashSessionToken(rawToken)));
    }
  }

  cookieStore.delete(ADMIN_SESSION_COOKIE);
}

export async function requireAdminPermission(
  permission: AdminPermission,
): Promise<AdminSessionUser> {
  const session = await getCurrentAdminSession();
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
  if (!hasPermission(session.role, permission)) {
    throw new Error("FORBIDDEN");
  }
  return session;
}
