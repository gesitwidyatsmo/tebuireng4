import { eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { galleryItems } from "@/db/schema";
import { recordAuditLog } from "@/lib/audit";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import { getClientIp } from "@/lib/auth/rate-limit";
import { CACHE_TAGS, invalidateContent } from "@/lib/cache";
import { deleteR2Object } from "@/lib/r2";

const galleryUpdateSchema = z.object({
  title: z.string().trim().min(2).max(160),
  category: z.string().trim().min(2).max(80),
  filterGroup: z.enum([
    "Lingkungan & Fasilitas",
    "Kegiatan Belajar",
    "Kepesantrenan",
  ]),
  aspectClass: z.string().trim().min(3).max(40),
  r2Key: z.string().trim().max(255).nullable().optional(),
  imageSrc: z.string().trim().min(1).max(255),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  alt: z.string().trim().min(2).max(255),
  isCutout: z.boolean(),
  sortOrder: z.number().int(),
  isVisible: z.boolean(),
});

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await authorizeAdmin("gallery:manage");
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;
    const body = await request.json();
    const data = galleryUpdateSchema.parse(body);

    const db = getDb();
    const existingRows = await db
      .select()
      .from(galleryItems)
      .where(eq(galleryItems.id, id))
      .limit(1);

    const existing = existingRows[0];
    if (!existing) {
      return NextResponse.json(
        { error: "Item galeri tidak ditemukan." },
        { status: 404 },
      );
    }

    await db
      .update(galleryItems)
      .set({
        title: data.title,
        category: data.category,
        filterGroup: data.filterGroup,
        aspectClass: data.aspectClass,
        r2Key: data.r2Key ?? null,
        imageSrc: data.imageSrc,
        width: data.width,
        height: data.height,
        alt: data.alt,
        isCutout: data.isCutout,
        sortOrder: data.sortOrder,
        isVisible: data.isVisible,
      })
      .where(eq(galleryItems.id, id));

    if (existing.r2Key && existing.r2Key !== data.r2Key) {
      await deleteR2Object(existing.r2Key).catch(() => {});
    }

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "UPDATE_GALLERY_ITEM",
      entityType: "gallery_items",
      entityId: id,
      afterJson: { title: data.title, isVisible: data.isVisible },
      ipAddress: getClientIp(request.headers),
    });

    invalidateContent([CACHE_TAGS.gallery], ["/", "/galeri"]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error);
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await authorizeAdmin("gallery:manage");
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;
    const db = getDb();
    const existingRows = await db
      .select()
      .from(galleryItems)
      .where(eq(galleryItems.id, id))
      .limit(1);

    const existing = existingRows[0];
    if (!existing) {
      return NextResponse.json(
        { error: "Item galeri tidak ditemukan." },
        { status: 404 },
      );
    }

    await db.delete(galleryItems).where(eq(galleryItems.id, id));

    if (existing.r2Key) {
      await deleteR2Object(existing.r2Key).catch(() => {});
    }

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "DELETE_GALLERY_ITEM",
      entityType: "gallery_items",
      entityId: id,
      beforeJson: { title: existing.title, imageSrc: existing.imageSrc },
      ipAddress: getClientIp(request.headers),
    });

    invalidateContent([CACHE_TAGS.gallery], ["/", "/galeri"]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error);
  }
}
