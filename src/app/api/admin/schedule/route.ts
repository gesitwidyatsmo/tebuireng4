import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { scheduleActivities } from "@/db/schema";
import { recordAuditLog } from "@/lib/audit";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import { getClientIp } from "@/lib/auth/rate-limit";
import { CACHE_TAGS, invalidateContent } from "@/lib/cache";

const schedulePayloadSchema = z.object({
  daily: z
    .array(
      z.object({
        time: z.string().trim().min(2).max(40),
        activity: z.string().trim().min(2).max(300),
        isHighlight: z.boolean().default(false),
      }),
    )
    .min(1),
  weekly: z.array(z.string().trim().min(2).max(300)),
  annual: z.array(z.string().trim().min(2).max(300)),
});

export async function PUT(request: NextRequest) {
  const auth = await authorizeAdmin("schedule:manage");
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const data = schedulePayloadSchema.parse(body);

    const db = getDb();
    await db.delete(scheduleActivities);
    await db.insert(scheduleActivities).values([
      ...data.daily.map((item, idx) => ({
        kind: "daily" as const,
        timeLabel: item.time,
        activity: item.activity,
        isHighlight: item.isHighlight,
        sortOrder: idx + 1,
      })),
      ...data.weekly.map((activity, idx) => ({
        kind: "weekly" as const,
        timeLabel: null,
        activity,
        isHighlight: false,
        sortOrder: idx + 1,
      })),
      ...data.annual.map((activity, idx) => ({
        kind: "annual" as const,
        timeLabel: null,
        activity,
        isHighlight: false,
        sortOrder: idx + 1,
      })),
    ]);

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "UPDATE_SCHEDULE",
      entityType: "schedule_activities",
      entityId: "all",
      afterJson: {
        dailyCount: data.daily.length,
        weeklyCount: data.weekly.length,
        annualCount: data.annual.length,
      },
      ipAddress: getClientIp(request.headers),
    });

    invalidateContent([CACHE_TAGS.schedule], ["/", "/kepesantrenan"]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error);
  }
}
