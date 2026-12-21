import { getDb, isDatabaseConfigured } from "@/db";
import { auditLogs } from "@/db/schema";

export async function recordAuditLog(params: {
  userId: string;
  userEmail: string;
  action: string;
  entityType: string;
  entityId: string;
  beforeJson?: unknown;
  afterJson?: unknown;
  ipAddress?: string | null;
}): Promise<void> {
  if (!isDatabaseConfigured()) return;

  try {
    const db = getDb();
    await db.insert(auditLogs).values({
      userId: params.userId,
      userEmail: params.userEmail,
      action: params.action,
      entityType: params.entityType,
      entityId: params.entityId,
      beforeJson: params.beforeJson ?? null,
      afterJson: params.afterJson ?? null,
      ipAddress: params.ipAddress ?? null,
    });
  } catch (error) {
    console.error("[audit] Gagal mencatat audit log:", error);
  }
}
