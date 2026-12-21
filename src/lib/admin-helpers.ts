import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { siteSettings } from "@/db/schema";

export function normalizeWaNumber(input: string): string {
  const digits = input.replace(/\D+/g, "");
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith("62")) {
    return digits;
  }
  return `62${digits}`;
}

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 120);
}

export async function getSettingValue<T>(settingKey: string): Promise<T | null> {
  const db = getDb();
  const rows = await db
    .select({ valueJson: siteSettings.valueJson })
    .from(siteSettings)
    .where(eq(siteSettings.settingKey, settingKey))
    .limit(1);

  return (rows[0]?.valueJson as T | undefined) ?? null;
}

export async function upsertSiteSetting(
  settingKey: string,
  valueJson: unknown,
  userId: string,
): Promise<void> {
  const db = getDb();
  await db
    .insert(siteSettings)
    .values({
      settingKey,
      valueJson,
      updatedBy: userId,
    })
    .onDuplicateKeyUpdate({
      set: {
        valueJson,
        updatedBy: userId,
      },
    });
}
