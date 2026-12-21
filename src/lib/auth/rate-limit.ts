import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { loginAttempts } from "@/db/schema";

const MAX_ATTEMPTS = 5;
const LOCK_MINUTES = 15;

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  return headers.get("x-real-ip")?.slice(0, 64) ?? "unknown";
}

export async function checkLoginRateLimit(
  identifier: string,
): Promise<{ allowed: boolean; retryAfterMinutes?: number }> {
  const db = getDb();
  const rows = await db
    .select()
    .from(loginAttempts)
    .where(eq(loginAttempts.identifier, identifier))
    .limit(1);

  const record = rows[0];
  if (!record || !record.lockedUntil) {
    return { allowed: true };
  }

  const now = new Date();
  if (record.lockedUntil > now) {
    const diffMs = record.lockedUntil.getTime() - now.getTime();
    return {
      allowed: false,
      retryAfterMinutes: Math.max(1, Math.ceil(diffMs / 60_000)),
    };
  }

  return { allowed: true };
}

export async function recordFailedLoginAttempt(
  identifier: string,
): Promise<void> {
  const db = getDb();
  const rows = await db
    .select()
    .from(loginAttempts)
    .where(eq(loginAttempts.identifier, identifier))
    .limit(1);

  const existing = rows[0];
  const now = new Date();

  if (!existing) {
    await db.insert(loginAttempts).values({
      identifier,
      attempts: 1,
      lockedUntil: null,
    });
    return;
  }

  const wasExpiredLock = existing.lockedUntil && existing.lockedUntil <= now;
  const nextAttempts = wasExpiredLock ? 1 : existing.attempts + 1;
  const lockedUntil =
    nextAttempts >= MAX_ATTEMPTS
      ? new Date(now.getTime() + LOCK_MINUTES * 60_000)
      : null;

  await db
    .update(loginAttempts)
    .set({
      attempts: nextAttempts,
      lockedUntil,
    })
    .where(eq(loginAttempts.id, existing.id));
}

export async function clearLoginAttempts(identifier: string): Promise<void> {
  const db = getDb();
  await db
    .delete(loginAttempts)
    .where(eq(loginAttempts.identifier, identifier));
}
