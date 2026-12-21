"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  CalendarDays,
  ChevronRight,
  Clock,
  ExternalLink,
  Images,
  LayoutDashboard,
  LogOut,
  Newspaper,
  Phone,
  Shield,
  SlidersHorizontal,
  Users,
  Wallet,
} from "lucide-react";
import { useState, type ComponentType } from "react";
import { ContactsEditor } from "@/components/admin/editors/ContactsEditor";
import { FeesEditor } from "@/components/admin/editors/FeesEditor";
import { GalleryEditor } from "@/components/admin/editors/GalleryEditor";
import { HeroEditor } from "@/components/admin/editors/HeroEditor";
import { KabarEditor } from "@/components/admin/editors/KabarEditor";
import { PsbEditor } from "@/components/admin/editors/PsbEditor";
import { ScheduleAndFaqEditor } from "@/components/admin/editors/ScheduleAndFaqEditor";
import { UnitsAndSiteEditor } from "@/components/admin/editors/UnitsAndSiteEditor";
import {
  UsersEditor,
  type AdminUserItem,
} from "@/components/admin/editors/UsersEditor";
import { BrandMark } from "@/components/shared/BrandMark";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { FaqItem } from "@/data/faq";
import type { EducationUnit } from "@/data/units";
import { hasPermission, type AdminPermission } from "@/lib/auth/roles";
import type { AdminSessionUser } from "@/lib/auth/session";
import { cn } from "@/lib/cn";
import type {
  ContactsBundle,
  FeeDataBundle,
  GalleryItemRecord,
  KabarPostRecord,
  PsbDataBundle,
  ScheduleBundle,
  SiteContentBundle,
} from "@/lib/repositories/content";

type AdminTabId =
  | "overview"
  | "hero"
  | "psb"
  | "fees"
  | "kabar"
  | "gallery"
  | "contacts"
  | "units"
  | "schedule"
  | "users";

interface AuditLogPreview {
  id: number;
  userEmail: string;
  action: string;
  entityType: string;
  entityId: string;
  createdAt: string;
}

interface AdminDashboardClientProps {
  session: AdminSessionUser;
  r2Configured: boolean;
  siteBundle: SiteContentBundle;
  units: EducationUnit[];
  psb: PsbDataBundle;
  fees: FeeDataBundle;
  contacts: ContactsBundle;
  kabarPosts: KabarPostRecord[];
  galleryItems: GalleryItemRecord[];
  schedule: ScheduleBundle;
  faq: FaqItem[];
  users: AdminUserItem[];
  auditLogs: AuditLogPreview[];
}

const ROLE_LABELS: Record<AdminSessionUser["role"], string> = {
  super_admin: "Super Admin",
  admin_psb: "Admin PSB",
  admin_humas: "Admin Humas",
};

interface NavTabDef {
  id: AdminTabId;
  label: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  permission?: AdminPermission;
}

const NAV_TABS: NavTabDef[] = [
  { id: "overview", label: "Ringkasan", icon: LayoutDashboard },
  {
    id: "hero",
    label: "Hero & CTA",
    icon: SlidersHorizontal,
    permission: "site:hero",
  },
  {
    id: "psb",
    label: "Jadwal & PSB",
    icon: CalendarDays,
    permission: "psb:schedule",
  },
  { id: "fees", label: "Rincian Biaya", icon: Wallet, permission: "psb:fees" },
  {
    id: "kabar",
    label: "Kabar & Berita",
    icon: Newspaper,
    permission: "kabar:manage",
  },
  {
    id: "gallery",
    label: "Galeri Foto",
    icon: Images,
    permission: "gallery:manage",
  },
  {
    id: "contacts",
    label: "Kontak & Sosmed",
    icon: Phone,
    permission: "contacts:edit",
  },
  {
    id: "units",
    label: "Unit & Profil",
    icon: Building2,
    permission: "units:edit",
  },
  {
    id: "schedule",
    label: "Jadwal & FAQ",
    icon: Clock,
    permission: "schedule:manage",
  },
  { id: "users", label: "Akun Admin", icon: Users, permission: "users:manage" },
];

const TAB_META: Record<AdminTabId, { title: string; description: string }> = {
  overview: {
    title: "Dashboard Pengelola Website",
    description:
      "Ringkasan kondisi konten dan aktivitas terbaru. Perubahan yang disimpan langsung memperbarui cache website publik.",
  },
  hero: {
    title: "Hero & CTA Beranda",
    description:
      "Atur mode tampilan hero, teks sambutan, tombol aksi, dan bagian ajakan di akhir halaman beranda.",
  },
  psb: {
    title: "Jadwal & Informasi PSB",
    description:
      "Kelola tahun ajaran, tautan pendaftaran, gelombang, info pembayaran, layanan offline, dan langkah pendaftaran.",
  },
  fees: {
    title: "Rincian Biaya Pendidikan",
    description:
      "Perbarui biaya pendaftaran, syahriyah bulanan, komponen biaya tiap jenjang, serta catatannya.",
  },
  kabar: {
    title: "Kabar & Berita Pondok",
    description:
      "Tulis, sunting, dan atur artikel kabar yang tampil di halaman Kabar dan beranda.",
  },
  gallery: {
    title: "Galeri Foto",
    description:
      "Kelola foto kegiatan pondok, kategori, urutan tampil, dan visibilitasnya di halaman galeri.",
  },
  contacts: {
    title: "Kontak & Media Sosial",
    description:
      "Perbarui kontak panitia PSB, WhatsApp resmi, dan tautan media sosial pondok.",
  },
  units: {
    title: "Unit Pendidikan & Profil",
    description:
      "Kelola identitas dan legalitas tiap jenjang pendidikan, serta identitas pondok, visi-misi, dan fasilitas.",
  },
  schedule: {
    title: "Jadwal Harian & FAQ",
    description:
      "Atur jadwal kegiatan santri dan daftar pertanyaan yang sering diajukan calon wali santri.",
  },
  users: {
    title: "Akun Admin",
    description:
      "Tambah dan kelola akun pengurus beserta peran aksesnya di panel admin.",
  },
};

export function AdminDashboardClient({
  session,
  r2Configured,
  siteBundle,
  units,
  psb,
  fees,
  contacts,
  kabarPosts,
  galleryItems,
  schedule,
  faq,
  users,
  auditLogs,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTabId>("overview");
  const [loggingOut, setLoggingOut] = useState(false);

  const allowedTabs = NAV_TABS.filter(
    (tab) => !tab.permission || hasPermission(session.role, tab.permission),
  );
  const activeTabDef =
    allowedTabs.find((tab) => tab.id === activeTab) ?? NAV_TABS[0];
  const ActiveTabIcon = activeTabDef.icon;
  const activeMeta = TAB_META[activeTabDef.id];
  const shortcutTabs = allowedTabs.filter((tab) => tab.id !== "overview");

  const kpiCards = [
    {
      label: "Mode Hero Aktif",
      icon: SlidersHorizontal,
      value:
        siteBundle.heroSettings.mode === "psb" ? "PSB Aktif" : "Profil Pondok",
      meta: `Badge PSB: ${siteBundle.heroSettings.showPsbBadge ? "Aktif" : "Tersembunyi"}`,
      dotClass: siteBundle.heroSettings.showPsbBadge
        ? "bg-success"
        : "bg-muted/50",
    },
    {
      label: "Tahun Ajaran PSB",
      icon: CalendarDays,
      value: psb.academicYear,
      meta: `${psb.waves.length} gelombang terdaftar`,
      dotClass: "bg-primary",
    },
    {
      label: "Konten Publik",
      icon: Newspaper,
      value: `${kabarPosts.length} Kabar · ${galleryItems.length} Foto`,
      meta: `Cloudflare R2: ${r2Configured ? "Terhubung" : "Belum dikonfigurasi"}`,
      dotClass: r2Configured ? "bg-success" : "bg-warning",
    },
    {
      label: "WA Utama Website",
      icon: Phone,
      value: contacts.officialWhatsapp.phoneDisplay,
      meta: contacts.officialWhatsapp.name,
      dotClass: "bg-primary",
    },
  ];

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-cream">
      <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-5 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <BrandMark compact className="sm:hidden" />
              <BrandMark className="hidden sm:inline-flex" />
              <Badge variant="primary-soft" className="hidden sm:inline-flex">
                Panel Admin
              </Badge>
            </div>

            <div className="ml-auto flex items-center gap-2 sm:gap-3">
              <div className="hidden text-right lg:block">
                <p className="text-sm font-semibold text-ink">{session.name}</p>
                <p className="text-xs text-muted">
                  {ROLE_LABELS[session.role]} &middot; {session.email}
                </p>
              </div>

              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-[var(--radius-control)] border border-line bg-cream px-0 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 sm:px-3.5"
              >
                <span className="sr-only sm:not-sr-only">Lihat Situs</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={loggingOut}
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>{loggingOut ? "Keluar..." : "Keluar"}</span>
              </Button>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 border-t border-line/70 pt-2.5 text-xs text-muted lg:hidden">
            <span className="font-semibold text-ink">{session.name}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{ROLE_LABELS[session.role]}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              &middot;
            </span>
            <span className="hidden min-w-0 truncate sm:inline">
              {session.email}
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-5 md:px-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:py-8">
        <aside aria-label="Menu Admin" className="min-w-0">
          <nav
            aria-label="Navigasi Panel Admin"
            className="flex gap-1.5 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-surface p-1.5 shadow-[var(--shadow-card)] lg:sticky lg:top-28 lg:flex-col lg:overflow-visible"
          >
            {allowedTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-[var(--radius-control)] px-3.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                    isActive
                      ? "bg-primary text-white shadow-xs"
                      : "text-ink hover:bg-primary-soft/70",
                  )}
                >
                  <Icon
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="min-w-0 space-y-6">
          <div className="flex items-start gap-3.5">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-primary-soft text-primary"
              aria-hidden="true"
            >
              <ActiveTabIcon
                className="h-5 w-5"
                strokeWidth={1.75}
              />
            </span>
            <div className="min-w-0 space-y-1">
              <h1
                id="admin-page-title"
                className="font-heading text-2xl font-extrabold tracking-tight text-ink md:text-3xl"
              >
                {activeMeta.title}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-muted">
                {activeMeta.description}
              </p>
            </div>
          </div>

          <div aria-labelledby="admin-page-title">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {kpiCards.map((kpi) => {
                    const Icon = kpi.icon;
                    return (
                      <Card
                        key={kpi.label}
                        reveal={false}
                        hoverLift={false}
                        className="space-y-3 p-5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                            {kpi.label}
                          </p>
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-primary-soft text-primary"
                            aria-hidden="true"
                          >
                            <Icon className="h-4 w-4" strokeWidth={1.75} />
                          </span>
                        </div>
                        <div className="space-y-1">
                          <p className="font-heading text-lg font-extrabold break-words text-ink sm:text-xl">
                            {kpi.value}
                          </p>
                          <p className="flex items-center gap-1.5 text-xs text-muted">
                            <span
                              className={cn(
                                "h-1.5 w-1.5 shrink-0 rounded-full",
                                kpi.dotClass,
                              )}
                              aria-hidden="true"
                            />
                            <span>{kpi.meta}</span>
                          </p>
                        </div>
                      </Card>
                    );
                  })}
                </div>

                {shortcutTabs.length > 0 && (
                  <section
                    aria-labelledby="admin-shortcuts-title"
                    className="space-y-3"
                  >
                    <div className="space-y-0.5">
                      <h2
                        id="admin-shortcuts-title"
                        className="font-heading text-lg font-bold text-ink"
                      >
                        Pintasan Pengelolaan
                      </h2>
                      <p className="text-sm text-muted">
                        Pilih bagian konten yang ingin diperbarui.
                      </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {shortcutTabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className="group flex min-h-12 items-center gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-3.5 text-left shadow-[var(--shadow-card)] transition-colors hover:border-primary/40 hover:bg-primary-soft/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
                          >
                            <span
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white"
                              aria-hidden="true"
                            >
                              <Icon
                                className="h-4 w-4"
                                strokeWidth={1.75}
                              />
                            </span>
                            <span className="min-w-0 flex-1 font-heading text-sm font-bold text-ink">
                              {tab.label}
                            </span>
                            <ChevronRight
                              className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}

                {hasPermission(session.role, "audit:view") && (
                  <Card
                    reveal={false}
                    hoverLift={false}
                    className="space-y-4 p-5 sm:p-6"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-primary-soft text-primary"
                        aria-hidden="true"
                      >
                        <Shield className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <div className="space-y-0.5">
                        <h2 className="font-heading text-lg font-bold text-ink">
                          Log Aktivitas Terbaru
                        </h2>
                        <p className="text-xs text-muted">
                          15 catatan terakhir perubahan konten dan akun.
                        </p>
                      </div>
                    </div>

                    {auditLogs.length === 0 ? (
                      <p className="rounded-[var(--radius-control)] border border-dashed border-line bg-cream/60 px-4 py-6 text-center text-sm text-muted">
                        Belum ada catatan aktivitas.
                      </p>
                    ) : (
                      <ol className="divide-y divide-line">
                        {auditLogs.map((log) => (
                          <li
                            key={log.id}
                            className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                          >
                            <div className="min-w-0 space-y-0.5">
                              <p className="text-sm font-semibold break-words text-ink">
                                {log.action}
                              </p>
                              <p className="text-xs break-words text-muted">
                                <span className="rounded bg-cream px-1.5 py-0.5 font-medium text-ink/80">
                                  {log.entityType}: {log.entityId}
                                </span>{" "}
                                oleh {log.userEmail}
                              </p>
                            </div>
                            <span className="shrink-0 text-xs text-muted tabular-nums">
                              {log.createdAt}
                            </span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </Card>
                )}
              </div>
            )}

            {activeTab === "hero" && (
              <HeroEditor initialSite={siteBundle} r2Configured={r2Configured} />
            )}
            {activeTab === "psb" && <PsbEditor initialPsb={psb} />}
            {activeTab === "fees" && <FeesEditor initialFees={fees} />}
            {activeTab === "kabar" && (
              <KabarEditor
                initialPosts={kabarPosts}
                r2Configured={r2Configured}
              />
            )}
            {activeTab === "gallery" && (
              <GalleryEditor
                initialItems={galleryItems}
                r2Configured={r2Configured}
              />
            )}
            {activeTab === "contacts" && (
              <ContactsEditor
                initialContacts={contacts.committeeContacts}
                initialSocialLinks={siteBundle.socialLinks}
              />
            )}
            {activeTab === "units" && (
              <UnitsAndSiteEditor
                initialUnits={units}
                initialSite={siteBundle}
              />
            )}
            {activeTab === "schedule" && (
              <ScheduleAndFaqEditor
                initialSchedule={schedule}
                initialFaq={faq}
              />
            )}
            {activeTab === "users" && (
              <UsersEditor
                initialUsers={users}
                currentUserId={session.userId}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
