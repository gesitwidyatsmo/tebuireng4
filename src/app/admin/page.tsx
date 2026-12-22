import { asc, desc } from "drizzle-orm";
import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import type { AdminUserItem } from "@/components/admin/editors/UsersEditor";
import { getDb, isDatabaseConfigured } from "@/db";
import { auditLogs, galleryItems, kabarPosts, users } from "@/db/schema";
import { hasPermission } from "@/lib/auth/roles";
import { resolveAdminTab, TAB_QUERY_PARAM } from "@/lib/admin-tabs";
import { getCurrentAdminSession } from "@/lib/auth/session";
import { isR2Configured } from "@/lib/r2";
import {
  getContactsData,
  getFaqData,
  getFeesData,
  getPsbData,
  getScheduleData,
  getSiteContent,
  getUnitsData,
  type GalleryItemRecord,
  type KabarPostRecord,
} from "@/lib/repositories/content";

export const dynamic = "force-dynamic";

interface AdminDashboardPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function AdminDashboardPage({
  searchParams,
}: AdminDashboardPageProps) {
  if (!isDatabaseConfigured()) {
    redirect("/admin/login");
  }

  const session = await getCurrentAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const resolvedSearchParams = await searchParams;
  const initialTab = resolveAdminTab(
    resolvedSearchParams[TAB_QUERY_PARAM],
    session.role,
  );

  const db = getDb();

  const [
    siteBundle,
    units,
    psb,
    fees,
    contacts,
    schedule,
    faq,
    allKabarRows,
    allGalleryRows,
    userRows,
    auditRows,
  ] = await Promise.all([
    getSiteContent(),
    getUnitsData(),
    getPsbData(),
    getFeesData(),
    getContactsData(),
    getScheduleData(),
    getFaqData(),
    db
      .select()
      .from(kabarPosts)
      .orderBy(desc(kabarPosts.isPinned), desc(kabarPosts.id)),
    db.select().from(galleryItems).orderBy(asc(galleryItems.sortOrder)),
    hasPermission(session.role, "users:manage")
      ? db
          .select({
            id: users.id,
            name: users.name,
            email: users.email,
            role: users.role,
            isActive: users.isActive,
          })
          .from(users)
          .orderBy(desc(users.createdAt))
      : Promise.resolve<AdminUserItem[]>([]),
    hasPermission(session.role, "audit:view")
      ? db
          .select()
          .from(auditLogs)
          .orderBy(desc(auditLogs.createdAt))
          .limit(15)
      : Promise.resolve([]),
  ]);

  const kabarList: KabarPostRecord[] = allKabarRows.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    dateLabel: row.dateLabel,
    excerpt: row.excerpt,
    content: row.contentJson,
    image: row.imageJson ?? undefined,
    actionLink: row.actionLinkJson ?? undefined,
    status: row.status,
    isPinned: row.isPinned,
  }));

  const galleryList: GalleryItemRecord[] = allGalleryRows.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category,
    filterGroup: row.filterGroup,
    aspectClass: row.aspectClass,
    r2Key: row.r2Key,
    sortOrder: row.sortOrder,
    isVisible: row.isVisible,
    image: {
      src: row.imageSrc,
      width: row.width,
      height: row.height,
      alt: row.alt,
      isCutout: row.isCutout,
    },
  }));

  const formattedLogs = auditRows.map((row) => ({
    id: row.id,
    userEmail: row.userEmail,
    action: row.action,
    entityType: row.entityType,
    entityId: row.entityId,
    createdAt: new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Jakarta",
      timeZoneName: "short",
    }).format(row.createdAt),
  }));

  return (
    <AdminDashboardClient
      session={session}
      initialTab={initialTab}
      r2Configured={isR2Configured()}
      siteBundle={siteBundle}
      units={units}
      psb={psb}
      fees={fees}
      contacts={contacts}
      kabarPosts={kabarList}
      galleryItems={galleryList}
      schedule={schedule}
      faq={faq}
      users={userRows}
      auditLogs={formattedLogs}
    />
  );
}
