import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getSettingValue, upsertSiteSetting } from "@/lib/admin-helpers";
import { recordAuditLog } from "@/lib/audit";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import { getClientIp } from "@/lib/auth/rate-limit";
import { CACHE_TAGS, invalidateContent } from "@/lib/cache";

const siteIdentityPayloadSchema = z.object({
  site: z.object({
    name: z.string().trim().min(2).max(160),
    shortName: z.string().trim().min(2).max(80),
    tagline: z.string().trim().min(2).max(255),
    description: z.string().trim().min(10).max(400),
    url: z.string().trim().url(),
    establishedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    inauguratedBy: z.string().trim().min(2).max(160),
    kemenagPermit: z.string().trim().min(2).max(160),
    kemenagPermitDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    nspp: z.string().trim().min(4).max(40),
    yayasan: z.string().trim().min(2).max(160),
    address: z.object({
      street: z.string().trim().min(2).max(120),
      district: z.string().trim().min(2).max(120),
      regency: z.string().trim().min(2).max(120),
      province: z.string().trim().min(2).max(80),
      full: z.string().trim().min(5).max(300),
      psbOffice: z.string().trim().min(5).max(250),
      mapsSearchUrl: z.string().trim().url(),
      mapsEmbedUrl: z.string().trim().url(),
    }),
    copyrightYear: z.number().int().min(2024).max(2100),
  }),
  visiMisi: z.object({
    visi: z.string().trim().min(10).max(500),
    misi: z.array(z.string().trim().min(5).max(500)).min(1),
    tujuan: z.array(z.string().trim().min(5).max(600)).min(1),
  }),
  facilities: z.array(z.string().trim().min(2).max(120)).min(1),
});

export async function PUT(request: NextRequest) {
  const auth = await authorizeAdmin("site:identity");
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const data = siteIdentityPayloadSchema.parse(body);

    const prevSite = await getSettingValue("site_identity");

    await upsertSiteSetting("site_identity", data.site, auth.session.userId);
    await upsertSiteSetting("visi_misi", data.visiMisi, auth.session.userId);
    await upsertSiteSetting(
      "facilities",
      data.facilities,
      auth.session.userId,
    );

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "UPDATE_SITE_IDENTITY",
      entityType: "site_settings",
      entityId: "site_identity",
      beforeJson: prevSite,
      afterJson: data.site,
      ipAddress: getClientIp(request.headers),
    });

    invalidateContent(
      [CACHE_TAGS.site],
      ["/", "/profil", "/profil/legalitas", "/kepesantrenan", "/kontak"],
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error);
  }
}
