import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { faqItems } from "@/db/schema";
import { recordAuditLog } from "@/lib/audit";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import { getClientIp } from "@/lib/auth/rate-limit";
import { CACHE_TAGS, invalidateContent } from "@/lib/cache";

const faqPayloadSchema = z.object({
  items: z
    .array(
      z.object({
        question: z.string().trim().min(5).max(255),
        answer: z.string().trim().min(5).max(1500),
        scope: z.enum(["umum", "psb"]),
      }),
    )
    .min(1),
});

export async function PUT(request: NextRequest) {
  const auth = await authorizeAdmin("faq:manage");
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const data = faqPayloadSchema.parse(body);

    const db = getDb();
    await db.delete(faqItems);
    await db.insert(faqItems).values(
      data.items.map((item, index) => ({
        question: item.question,
        answer: item.answer,
        scope: item.scope,
        sortOrder: index + 1,
      })),
    );

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "UPDATE_FAQ",
      entityType: "faq_items",
      entityId: "all",
      afterJson: { count: data.items.length },
      ipAddress: getClientIp(request.headers),
    });

    invalidateContent(
      [CACHE_TAGS.faq],
      ["/", "/psb", "/jenjang/smpit", "/jenjang/smait", "/jenjang/salaf"],
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error);
  }
}
