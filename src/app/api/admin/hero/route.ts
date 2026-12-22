import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { SITE_MEDIA } from "@/data/site";
import { getSettingValue, upsertSiteSetting } from "@/lib/admin-helpers";
import { recordAuditLog } from "@/lib/audit";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import { getClientIp } from "@/lib/auth/rate-limit";
import { CACHE_TAGS, invalidateContent } from "@/lib/cache";
import { deleteR2Object } from "@/lib/r2";

const ctaSchema = z.object({
  label: z.string().trim().min(1).max(80),
  href: z.string().trim().min(1).max(200),
});

const heroPayloadSchema = z.object({
  mode: z.enum(["psb", "profil"]),
  showPsbBadge: z.boolean(),
  eyebrowText: z.string().trim().min(1).max(120),
  primaryCta: ctaSchema,
  secondaryCta: ctaSchema,
  headline: z.string().trim().min(1).max(200),
  subheadline: z.string().trim().min(1).max(400),
  closingCta: z.object({
    eyebrow: z.string().trim().min(1).max(120),
    headline: z.string().trim().min(1).max(200),
    description: z.string().trim().min(1).max(400),
    primaryCtaLabel: z.string().trim().min(1).max(80),
    secondaryCtaLabel: z.string().trim().min(1).max(80),
  }),
  heroImage: z
    .object({
      src: z.string().trim().min(1).max(255),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
      alt: z.string().trim().min(1).max(255),
      r2Key: z.string().trim().max(255).optional(),
    })
    .optional(),
});

export async function PUT(request: NextRequest) {
  const auth = await authorizeAdmin("site:hero");
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const data = heroPayloadSchema.parse(body);

    const prevSettings = await getSettingValue("hero_active_settings");
    const prevPresets =
      (await getSettingValue<Record<string, unknown>>("hero_presets")) ?? {};

    const nextActiveSettings = {
      mode: data.mode,
      showPsbBadge: data.showPsbBadge,
      eyebrowText: data.eyebrowText,
      primaryCta: data.primaryCta,
      secondaryCta: data.secondaryCta,
    };

    const nextPresets = {
      ...prevPresets,
      [data.mode]: nextActiveSettings,
    };

    const nextHeroCopy = {
      eyebrow: data.eyebrowText,
      headline: data.headline,
      subheadline: data.subheadline,
      primaryCtaLabel: data.primaryCta.label,
      secondaryCtaLabel: data.secondaryCta.label,
    };

    await upsertSiteSetting(
      "hero_active_settings",
      nextActiveSettings,
      auth.session.userId,
    );
    await upsertSiteSetting("hero_presets", nextPresets, auth.session.userId);
    await upsertSiteSetting("hero_copy", nextHeroCopy, auth.session.userId);
    await upsertSiteSetting(
      "closing_cta_copy",
      data.closingCta,
      auth.session.userId,
    );

    if (data.heroImage) {
      const currentMedia =
        (await getSettingValue<typeof SITE_MEDIA>("site_media")) ?? SITE_MEDIA;
      const oldHeroR2Key = currentMedia.heroCutout.r2Key;

      await upsertSiteSetting(
        "site_media",
        {
          ...currentMedia,
          heroCutout: data.heroImage,
        },
        auth.session.userId,
      );

      // Hapus objek lama hanya setelah site_media baru tersimpan dan key-nya berganti.
      if (oldHeroR2Key && oldHeroR2Key !== data.heroImage.r2Key) {
        await deleteR2Object(oldHeroR2Key).catch((error) => {
          console.error(
            "[hero] Gagal menghapus foto hero lama dari Cloudflare R2:",
            error,
          );
        });
      }
    }

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "UPDATE_HERO_SETTINGS",
      entityType: "site_settings",
      entityId: "hero_active_settings",
      beforeJson: prevSettings,
      afterJson: nextActiveSettings,
      ipAddress: getClientIp(request.headers),
    });

    invalidateContent([CACHE_TAGS.site], ["/", "/psb", "/profil", "/kontak"]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error);
  }
}
