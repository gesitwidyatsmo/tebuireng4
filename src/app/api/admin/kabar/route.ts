import { desc } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { kabarPosts } from "@/db/schema";
import { slugifyText } from "@/lib/admin-helpers";
import { recordAuditLog } from "@/lib/audit";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import { getClientIp } from "@/lib/auth/rate-limit";
import { CACHE_TAGS, invalidateContent } from "@/lib/cache";

const kabarCreateSchema = z.object({
  title: z.string().trim().min(3).max(255),
  slug: z.string().trim().max(191).optional(),
  category: z.enum(["Pengumuman", "Berita", "Prestasi", "Agenda"]),
  dateLabel: z.string().trim().min(1).max(100),
  excerpt: z.string().trim().min(5).max(600),
  content: z.array(z.string().trim().min(1)).min(1),
  image: z
    .object({
      src: z.string().trim().min(1).max(255),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
      alt: z.string().trim().min(1).max(255),
      r2Key: z.string().trim().max(255).optional(),
    })
    .nullable()
    .optional(),
  actionLink: z
    .object({
      label: z.string().trim().min(1).max(100),
      href: z.string().trim().min(1).max(200),
    })
    .nullable()
    .optional(),
  status: z.enum(["draft", "published"]).default("published"),
  isPinned: z.boolean().default(false),
});

export async function GET() {
  const auth = await authorizeAdmin("kabar:manage");
  if (!auth.ok) return auth.response;

  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(kabarPosts)
      .orderBy(desc(kabarPosts.isPinned), desc(kabarPosts.id));
    return NextResponse.json({ items: rows });
  } catch (error) {
    return handleAdminApiError(error);
  }
}

export async function POST(request: NextRequest) {
  const auth = await authorizeAdmin("kabar:manage");
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const data = kabarCreateSchema.parse(body);

    const baseSlug = slugifyText(data.slug || data.title) || `kabar-${Date.now()}`;
    const db = getDb();

    const result = await db.insert(kabarPosts).values({
      slug: baseSlug,
      title: data.title,
      category: data.category,
      dateLabel: data.dateLabel,
      excerpt: data.excerpt,
      contentJson: data.content,
      imageJson: data.image ?? null,
      actionLinkJson: data.actionLink ?? null,
      status: data.status,
      isPinned: data.isPinned,
      publishedAt: data.status === "published" ? new Date() : null,
      authorId: auth.session.userId,
    });

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "CREATE_KABAR",
      entityType: "kabar_posts",
      entityId: baseSlug,
      afterJson: { title: data.title, status: data.status },
      ipAddress: getClientIp(request.headers),
    });

    invalidateContent(
      [CACHE_TAGS.kabar],
      ["/", "/kabar", `/kabar/${baseSlug}`, "/sitemap.xml"],
    );

    return NextResponse.json({
      ok: true,
      id: result[0]?.insertId,
      slug: baseSlug,
    });
  } catch (error) {
    return handleAdminApiError(error);
  }
}
