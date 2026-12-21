import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { contacts } from "@/db/schema";
import { normalizeWaNumber, upsertSiteSetting } from "@/lib/admin-helpers";
import { recordAuditLog } from "@/lib/audit";
import { authorizeAdmin, handleAdminApiError } from "@/lib/auth/api-guard";
import { getClientIp } from "@/lib/auth/rate-limit";
import { CACHE_TAGS, invalidateContent } from "@/lib/cache";

const contactsPayloadSchema = z.object({
  committeeContacts: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(120),
        role: z.string().trim().min(1).max(120),
        phoneDisplay: z.string().trim().min(6).max(40),
        waNumber: z.string().trim().min(8).max(32),
        isOfficialWebsiteWa: z.boolean(),
      }),
    )
    .min(1),
  socialLinks: z
    .array(
      z.object({
        platform: z.enum(["Facebook", "Instagram", "TikTok", "YouTube"]),
        handle: z.string().trim().min(1).max(100),
        url: z.string().trim().url(),
        verified: z.boolean(),
      }),
    )
    .optional(),
});

export async function PUT(request: NextRequest) {
  const auth = await authorizeAdmin("contacts:edit");
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const data = contactsPayloadSchema.parse(body);

    const db = getDb();
    const prevContacts = await db.select().from(contacts);

    let officialAssigned = false;
    const normalizedContacts = data.committeeContacts.map((person, index) => {
      let isOfficial = person.isOfficialWebsiteWa;
      if (isOfficial) {
        if (officialAssigned) {
          isOfficial = false;
        } else {
          officialAssigned = true;
        }
      }
      return {
        name: person.name,
        role: person.role,
        phoneDisplay: person.phoneDisplay,
        waNumber: normalizeWaNumber(person.waNumber),
        isOfficialWebsiteWa: isOfficial,
        sortOrder: index + 1,
      };
    });

    if (!officialAssigned && normalizedContacts.length > 0) {
      normalizedContacts[0].isOfficialWebsiteWa = true;
    }

    await db.delete(contacts);
    await db.insert(contacts).values(normalizedContacts);

    if (data.socialLinks) {
      await upsertSiteSetting(
        "social_links",
        data.socialLinks,
        auth.session.userId,
      );
    }

    await recordAuditLog({
      userId: auth.session.userId,
      userEmail: auth.session.email,
      action: "UPDATE_CONTACTS",
      entityType: "contacts",
      entityId: "all",
      beforeJson: prevContacts,
      afterJson: normalizedContacts,
      ipAddress: getClientIp(request.headers),
    });

    invalidateContent(
      [CACHE_TAGS.contacts, CACHE_TAGS.site],
      ["/", "/psb", "/kontak"],
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error);
  }
}
