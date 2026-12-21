import crypto from "node:crypto";
import { asc } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { galleryItems } from "@/db/schema";
import { slugifyText } from "@/lib/admin-helpers";
import { recordAuditLog } from "@/lib/audit";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import { getClientIp } from "@/lib/auth/rate-limit";
import { CACHE_TAGS, invalidateContent } from "@/lib/cache";

const galleryCreateSchema = z.object({
  id: z.string().trim().max(80).optional(),
  title: z.string().trim().min(2).max(160),
  category: z.string().trim().min(2).max(80),
  filterGroup: z.enum([
    "Lingkungan & Fasilitas",
    "Kegiatan Belajar",
    "Kepesantrenan",
  ]),
  aspectClass: z.string().trim().min(3).max(40).default("aspect-[4/3]"),
  r2Key: z.string().trim().max(255).nullable().optional(),
  imageSrc: z.string().trim().min(1).max(255),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  alt: z.string().trim().min(2).max(255),
  isCutout: z.boolean().default(false),
  sortOrder: z.number().int().default(100),
  isVisible: z.boolean().default(true),
});

export async function GET() {
  const auth = await authorizeAdmin("gallery:manage");
  if (!auth.ok) return auth.response;

  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(galleryItems)
      .orderBy(asc(galleryItems.sortOrder));
    return NextResponse.json({ items: rows });
  } catch (error) {
    return handleAdminApiError(error);
  }
}

export async function POST(request: NextRequest) {
  const auth = await authorizeAdmin("gallery:manage");
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const data = galleryCreateSchema.parse(body);

    const id =
      slugifyText(data.id || data.title) ||
      `foto-${crypto.randomUUID().slice(0, 8)}`;
    const db = getDb();

    await db.insert(galleryItems).values({
      id,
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
    });

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "CREATE_GALLERY_ITEM",
      entityType: "gallery_items",
      entityId: id,
      afterJson: { title: data.title, imageSrc: data.imageSrc },
      ipAddress: getClientIp(request.headers),
    });

    invalidateContent([CACHE_TAGS.gallery], ["/", "/galeri"]);

    return NextResponse.json({ ok: true, id });
  } catch (error) {
    return handleAdminApiError(error);
  }
}
