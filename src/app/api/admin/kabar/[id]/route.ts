import { eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { kabarPosts } from "@/db/schema";
import { slugifyText } from "@/lib/admin-helpers";
import { recordAuditLog } from "@/lib/audit";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import { getClientIp } from "@/lib/auth/rate-limit";
import { CACHE_TAGS, invalidateContent } from "@/lib/cache";
import { deleteR2Object } from "@/lib/r2";

const kabarUpdateSchema = z.object({
  title: z.string().trim().min(3).max(255),
  slug: z.string().trim().min(1).max(191),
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
  status: z.enum(["draft", "published"]),
  isPinned: z.boolean(),
});

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await authorizeAdmin("kabar:manage");
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;
    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return NextResponse.json({ error: "ID kabar tidak valid." }, { status: 400 });
    }

    const body = await request.json();
    const data = kabarUpdateSchema.parse(body);

    const db = getDb();
    const existingRows = await db
      .select()
      .from(kabarPosts)
      .where(eq(kabarPosts.id, numericId))
      .limit(1);

    const existing = existingRows[0];
    if (!existing) {
      return NextResponse.json(
        { error: "Artikel kabar tidak ditemukan." },
        { status: 404 },
      );
    }

    const nextSlug = slugifyText(data.slug) || existing.slug;
    const oldR2Key = existing.imageJson?.r2Key;
    const newR2Key = data.image?.r2Key;

    await db
      .update(kabarPosts)
      .set({
        slug: nextSlug,
        title: data.title,
        category: data.category,
        dateLabel: data.dateLabel,
        excerpt: data.excerpt,
        contentJson: data.content,
        imageJson: data.image ?? null,
        actionLinkJson: data.actionLink ?? null,
        status: data.status,
        isPinned: data.isPinned,
        publishedAt:
          data.status === "published" && !existing.publishedAt
            ? new Date()
            : existing.publishedAt,
      })
      .where(eq(kabarPosts.id, numericId));

    if (oldR2Key && oldR2Key !== newR2Key) {
      await deleteR2Object(oldR2Key).catch(() => {});
    }

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "UPDATE_KABAR",
      entityType: "kabar_posts",
      entityId: String(numericId),
      beforeJson: { slug: existing.slug, status: existing.status },
      afterJson: { slug: nextSlug, status: data.status },
      ipAddress: getClientIp(request.headers),
    });

    invalidateContent(
      [CACHE_TAGS.kabar],
      ["/", "/kabar", `/kabar/${existing.slug}`, `/kabar/${nextSlug}`, "/sitemap.xml"],
    );

    return NextResponse.json({ ok: true, slug: nextSlug });
  } catch (error) {
    return handleAdminApiError(error);
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await authorizeAdmin("kabar:manage");
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;
    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return NextResponse.json({ error: "ID kabar tidak valid." }, { status: 400 });
    }

    const db = getDb();
    const existingRows = await db
      .select()
      .from(kabarPosts)
      .where(eq(kabarPosts.id, numericId))
      .limit(1);

    const existing = existingRows[0];
    if (!existing) {
      return NextResponse.json(
        { error: "Artikel kabar tidak ditemukan." },
        { status: 404 },
      );
    }

    await db.delete(kabarPosts).where(eq(kabarPosts.id, numericId));

    if (existing.imageJson?.r2Key) {
      await deleteR2Object(existing.imageJson.r2Key).catch(() => {});
    }

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "DELETE_KABAR",
      entityType: "kabar_posts",
      entityId: String(numericId),
      beforeJson: { slug: existing.slug, title: existing.title },
      ipAddress: getClientIp(request.headers),
    });

    invalidateContent(
      [CACHE_TAGS.kabar],
      ["/", "/kabar", `/kabar/${existing.slug}`, "/sitemap.xml"],
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error);
  }
}
