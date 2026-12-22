"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  Building2,
  CalendarDays,
  ChevronRight,
  Clock,
  ExternalLink,
  Images,
  LayoutDashboard,
  LogOut,
  Menu,
  Newspaper,
  Phone,
  Search,
  SlidersHorizontal,
  Users,
  Wallet,
  X,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
} from "react";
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
import {
  resolveAdminTab,
  TAB_QUERY_PARAM,
  type AdminTabId,
} from "@/lib/admin-tabs";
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
  initialTab: AdminTabId;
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

const NAV_GROUPS: { label: string; tabIds: AdminTabId[] }[] = [
  { label: "Utama", tabIds: ["overview"] },
  {
    label: "Konten Website",
    tabIds: ["hero", "psb", "fees", "kabar", "gallery", "schedule"],
  },
  { label: "Profil & Kontak", tabIds: ["contacts", "units"] },
  { label: "Sistem", tabIds: ["users"] },
];

const QUICK_ACCESS_IDS: AdminTabId[] = [
  "kabar",
  "psb",
  "fees",
  "gallery",
  "schedule",
  "hero",
  "contacts",
  "units",
  "users",
];

const KABAR_CATEGORY_ORDER = [
  "Pengumuman",
  "Berita",
  "Prestasi",
  "Agenda",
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

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "A";
  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function getKabarCategoryStats(posts: KabarPostRecord[]) {
  const counts = new Map<string, number>();
  KABAR_CATEGORY_ORDER.forEach((category) => counts.set(category, 0));
  posts.forEach((post) => {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  });
  return Array.from(counts.entries()).map(([category, count]) => ({
    category,
    count,
  }));
}

interface SidebarNavProps {
  groups: { label: string; tabs: NavTabDef[] }[];
  activeTab: AdminTabId;
  onSelectTab: (id: AdminTabId) => void;
}

function SidebarNav({ groups, activeTab, onSelectTab }: SidebarNavProps) {
  return (
    <nav aria-label="Navigasi Panel Admin" className="space-y-6">
      {groups.map((group) => (
        <div key={group.label} className="space-y-1.5">
          <p className="px-3.5 text-xs font-bold tracking-wider text-muted uppercase">
            {group.label}
          </p>
          <div className="space-y-1">
            {group.tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative flex min-h-11 w-full items-center gap-3 rounded-[var(--radius-control)] px-3.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                    isActive
                      ? "bg-primary-soft text-primary-dark"
                      : "text-muted hover:bg-cream hover:text-ink",
                  )}
                >
                  {isActive && (
                    <span
                      className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-primary"
                      aria-hidden="true"
                    />
                  )}
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      isActive
                        ? "text-primary"
                        : "text-muted transition-colors group-hover:text-primary",
                    )}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

export function AdminDashboardClient({
  session,
  initialTab,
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
  const [activeTab, setActiveTab] = useState<AdminTabId>(initialTab);
  const [loggingOut, setLoggingOut] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [menuQuery, setMenuQuery] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  const allowedTabs = NAV_TABS.filter(
    (tab) => !tab.permission || hasPermission(session.role, tab.permission),
  );
  const allowedTabIds = new Set(allowedTabs.map((tab) => tab.id));
  const navGroups = NAV_GROUPS.map((group) => ({
    label: group.label,
    tabs: group.tabIds
      .map((id) => allowedTabs.find((tab) => tab.id === id))
      .filter((tab): tab is NavTabDef => Boolean(tab)),
  })).filter((group) => group.tabs.length > 0);

  const activeTabDef =
    allowedTabs.find((tab) => tab.id === activeTab) ?? NAV_TABS[0];
  const ActiveTabIcon = activeTabDef.icon;
  const activeMeta = TAB_META[activeTabDef.id];

  const quickTabs = QUICK_ACCESS_IDS.map((id) =>
    allowedTabs.find((tab) => tab.id === id),
  )
    .filter((tab): tab is NavTabDef => Boolean(tab))
    .slice(0, 4);

  const initials = getInitials(session.name);
  const normalizedQuery = menuQuery.trim().toLowerCase();
  const searchResults =
    normalizedQuery.length > 0
      ? allowedTabs.filter((tab) =>
          tab.label.toLowerCase().includes(normalizedQuery),
        )
      : [];

  const kabarCategoryStats = getKabarCategoryStats(kabarPosts);
  const kabarMaxCount = Math.max(
    1,
    ...kabarCategoryStats.map((item) => item.count),
  );
  const publishedKabarCount = kabarPosts.filter(
    (post) => post.status === "published",
  ).length;
  const draftKabarCount = kabarPosts.length - publishedKabarCount;
  const recentKabar = kabarPosts.slice(0, 5);
  const recentLogs = auditLogs.slice(0, 6);

  useEffect(() => {
    if (!mobileNavOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileNavOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;
      const drawer = mobileDrawerRef.current;
      if (!drawer) return;

      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !drawer.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !drawer.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileNavOpen]);

  useEffect(() => {
    function syncTabFromUrl() {
      setActiveTab(
        resolveAdminTab(
          new URLSearchParams(window.location.search).get(TAB_QUERY_PARAM),
          session.role,
        ),
      );
    }

    window.addEventListener("popstate", syncTabFromUrl);
    return () => window.removeEventListener("popstate", syncTabFromUrl);
  }, [session.role]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [activeTab]);

  function handleSelectTab(id: AdminTabId) {
    setActiveTab(id);
    setMenuQuery("");
    setMobileNavOpen(false);

    const url = new URL(window.location.href);
    if (id === "overview") {
      url.searchParams.delete(TAB_QUERY_PARAM);
    } else {
      url.searchParams.set(TAB_QUERY_PARAM, id);
    }
    window.history.replaceState(window.history.state, "", url);
  }

  function closeMobileNav() {
    setMobileNavOpen(false);
    menuButtonRef.current?.focus();
  }

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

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
      iconClass: "bg-primary-soft text-primary",
    },
    {
      label: "Tahun Ajaran PSB",
      icon: CalendarDays,
      value: psb.academicYear,
      meta: `${psb.waves.length} gelombang terdaftar`,
      dotClass: "bg-primary",
      iconClass: "bg-accent-soft text-primary-dark",
    },
    {
      label: "Konten Publik",
      icon: Newspaper,
      value: `${kabarPosts.length} Kabar · ${galleryItems.length} Foto`,
      meta: `Cloudflare R2: ${r2Configured ? "Terhubung" : "Belum dikonfigurasi"}`,
      dotClass: r2Configured ? "bg-success" : "bg-warning",
      iconClass: "bg-primary-soft text-primary",
    },
    {
      label: "WA Utama Website",
      icon: Phone,
      value: contacts.officialWhatsapp.phoneDisplay,
      meta: contacts.officialWhatsapp.name,
      dotClass: "bg-primary",
      iconClass: "bg-accent-soft text-primary-dark",
    },
  ];

  return (
    <div className="min-h-screen bg-cream text-ink lg:grid lg:grid-cols-[272px_minmax(0,1fr)]">
      {/* Sidebar desktop */}
      <aside
        id="admin-desktop-sidebar"
        aria-label="Menu Admin"
        className="sticky top-0 hidden h-screen flex-col border-r border-line bg-surface lg:flex"
      >
        <div className="flex min-h-16 items-center border-b border-line px-5">
          <BrandMark />
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-5">
          <SidebarNav
            groups={navGroups}
            activeTab={activeTabDef.id}
            onSelectTab={handleSelectTab}
          />
        </div>

        <div className="space-y-3 border-t border-line p-4">
          <div className="rounded-[var(--radius-control)] border border-line bg-cream/70 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-ink">
                Penyimpanan Foto
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    r2Configured ? "bg-success" : "bg-warning",
                  )}
                  aria-hidden="true"
                />
                {r2Configured ? "R2 Aktif" : "Belum diatur"}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              {r2Configured
                ? "Unggahan foto tersimpan di Cloudflare R2."
                : "Isi kredensial R2 untuk mengunggah foto."}
            </p>
          </div>
          <p className="px-1 text-xs leading-relaxed text-muted">
            Tebuireng 4 Al-Ishlah &middot; Panel Admin
          </p>
        </div>
      </aside>

      {/* Drawer navigasi mobile */}
      {mobileNavOpen && (
        <div
          id="admin-mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi panel admin"
          className="fixed inset-0 z-50 lg:hidden"
        >
          <div
            aria-hidden="true"
            onClick={closeMobileNav}
            className="absolute inset-0 bg-ink/50 backdrop-blur-[2px]"
          />
          <div
            ref={mobileDrawerRef}
            className="absolute inset-y-0 left-0 flex w-[min(86vw,304px)] flex-col bg-surface shadow-2xl"
          >
            <div className="flex min-h-16 items-center justify-between gap-3 border-b border-line px-5 py-3">
              <BrandMark />
              <button
                type="button"
                autoFocus
                onClick={closeMobileNav}
                aria-label="Tutup menu navigasi"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[var(--radius-control)] border border-line text-ink transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-5">
              <SidebarNav
                groups={navGroups}
                activeTab={activeTabDef.id}
                onSelectTab={handleSelectTab}
              />
            </div>

            <div className="space-y-3 border-t border-line p-4">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white"
                  aria-hidden="true"
                >
                  {initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">
                    {session.name}
                  </p>
                  <p className="truncate text-xs text-muted">
                    {ROLE_LABELS[session.role]} &middot; {session.email}
                  </p>
                </div>
              </div>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={loggingOut}
                onClick={handleLogout}
                className="w-full"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>{loggingOut ? "Keluar..." : "Keluar dari Panel"}</span>
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="flex min-h-screen min-w-0 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-surface/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Buka menu navigasi"
            aria-expanded={mobileNavOpen}
            aria-controls="admin-mobile-nav"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-line text-ink transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-center md:hidden">
              <BrandMark compact />
            </div>
            <nav
              aria-label="Breadcrumb"
              className="hidden min-w-0 items-center gap-2 text-sm md:flex"
            >
              <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-muted">
                <LayoutDashboard
                  className="h-4 w-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                Panel Admin
              </span>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-muted/60"
                aria-hidden="true"
              />
              <span
                aria-current="page"
                className="truncate font-semibold text-ink"
              >
                {activeTabDef.label}
              </span>
            </nav>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-2.5">
            <div
              role="search"
              aria-label="Cari menu pengelolaan"
              className="relative hidden w-56 shrink-0 lg:block xl:w-64"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setMenuQuery("");
                }
              }}
            >
              <p role="status" aria-live="polite" className="sr-only">
                {normalizedQuery.length > 0
                  ? searchResults.length === 0
                    ? "Menu tidak ditemukan."
                    : `${searchResults.length} menu ditemukan.`
                  : ""}
              </p>
              <label htmlFor="admin-menu-search" className="sr-only">
                Cari menu pengelolaan
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="admin-menu-search"
                type="search"
                value={menuQuery}
                onChange={(event) => setMenuQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setMenuQuery("");
                    event.currentTarget.blur();
                  }
                }}
                placeholder="Cari menu..."
                autoComplete="off"
                className="min-h-11 w-full rounded-[var(--radius-control)] border border-line bg-cream/60 py-2 pr-3 pl-9 text-sm text-ink transition-colors placeholder:text-muted focus:border-primary focus:bg-surface focus:outline-none focus:ring-4 focus:ring-primary/25"
              />
              {normalizedQuery.length > 0 && (
                <div className="absolute top-full right-0 left-0 z-40 mt-2 overflow-hidden rounded-[var(--radius-control)] border border-line bg-surface shadow-[var(--shadow-card-hover)]">
                  {searchResults.length === 0 ? (
                    <p className="px-3.5 py-3 text-sm text-muted">
                      Menu tidak ditemukan.
                    </p>
                  ) : (
                    <ul className="max-h-72 overflow-y-auto py-1">
                      {searchResults.map((tab) => {
                        const Icon = tab.icon;
                        return (
                          <li key={tab.id}>
                            <button
                              type="button"
                              onClick={() => handleSelectTab(tab.id)}
                              className="flex min-h-11 w-full items-center gap-2.5 px-3.5 py-2 text-left text-sm font-medium text-ink transition-colors hover:bg-primary-soft focus-visible:bg-primary-soft focus-visible:outline-none"
                            >
                              <Icon
                                className="h-4 w-4 shrink-0 text-primary"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                              <span>{tab.label}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </div>

            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Lihat situs website utama di tab baru"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-line bg-surface px-3 text-sm font-semibold text-primary transition-colors hover:border-primary/40 hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Lihat Situs</span>
            </Link>

            <div className="hidden items-center gap-2.5 lg:flex">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white"
                aria-hidden="true"
              >
                {initials}
              </span>
              <span className="max-w-36 leading-tight">
                <span className="block truncate text-sm font-semibold text-ink">
                  {session.name}
                </span>
                <span className="block truncate text-xs text-muted">
                  {ROLE_LABELS[session.role]}
                </span>
              </span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              aria-label={
                loggingOut
                  ? "Sedang keluar dari panel admin"
                  : "Keluar dari panel admin"
              }
              title="Keluar"
              className="hidden min-h-11 min-w-11 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-line bg-surface px-3 text-sm font-semibold text-ink transition-colors hover:border-danger/30 hover:bg-danger/5 hover:text-danger focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 disabled:pointer-events-none disabled:opacity-60 md:inline-flex"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="hidden xl:inline">
                {loggingOut ? "Keluar..." : "Keluar"}
              </span>
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <section
            aria-labelledby="admin-page-title"
            className="space-y-6"
          >
            <div className="flex items-start gap-3.5">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-primary-soft text-primary"
                aria-hidden="true"
              >
                <ActiveTabIcon className="h-5 w-5" strokeWidth={1.75} />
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

            <div>
              {activeTab === "overview" && (
                <div className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {kpiCards.map((kpi) => {
                      const Icon = kpi.icon;
                      return (
                        <Card
                          key={kpi.label}
                          reveal={false}
                          hoverLift={false}
                          className="p-5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                              {kpi.label}
                            </p>
                            <span
                              className={cn(
                                "flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-control)]",
                                kpi.iconClass,
                              )}
                              aria-hidden="true"
                            >
                              <Icon
                                className="h-5 w-5"
                                strokeWidth={1.75}
                              />
                            </span>
                          </div>
                          <p className="mt-3 font-heading text-xl font-extrabold break-words text-ink 2xl:text-2xl">
                            {kpi.value}
                          </p>
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted">
                            <span
                              className={cn(
                                "h-1.5 w-1.5 shrink-0 rounded-full",
                                kpi.dotClass,
                              )}
                              aria-hidden="true"
                            />
                            <span>{kpi.meta}</span>
                          </p>
                        </Card>
                      );
                    })}
                  </div>

                  <div className="grid gap-5 xl:grid-cols-3">
                    <div className="space-y-5 xl:col-span-2">
                      <Card
                        reveal={false}
                        hoverLift={false}
                        className="space-y-5 p-5 sm:p-6"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div className="space-y-1">
                            <h2 className="font-heading text-lg font-bold text-ink">
                              Sebaran Kabar per Kategori
                            </h2>
                            <p className="text-sm text-muted">
                              Jumlah artikel tersimpan di halaman Kabar
                              berdasarkan kategori.
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-primary-dark">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-primary"
                                aria-hidden="true"
                              />
                              {publishedKabarCount} Terbit
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-2.5 py-1 text-muted">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-muted"
                                aria-hidden="true"
                              />
                              {draftKabarCount} Draf
                            </span>
                          </div>
                        </div>

                        {kabarPosts.length === 0 ? (
                          <p className="rounded-[var(--radius-control)] border border-dashed border-line bg-cream/60 px-4 py-8 text-center text-sm text-muted">
                            Belum ada artikel kabar yang tersimpan.
                          </p>
                        ) : (
                          <ul className="space-y-4">
                            {kabarCategoryStats.map(({ category, count }) => {
                              const widthPercent = Math.round(
                                (count / kabarMaxCount) * 100,
                              );
                              return (
                                <li
                                  key={category}
                                  className="grid grid-cols-[88px_minmax(0,1fr)_40px] items-center gap-3 sm:grid-cols-[120px_minmax(0,1fr)_48px]"
                                >
                                  <span className="truncate text-sm font-medium text-ink">
                                    {category}
                                  </span>
                                  <span
                                    className="h-2.5 overflow-hidden rounded-full bg-cream"
                                    aria-hidden="true"
                                  >
                                    <span
                                      className="block h-full rounded-full bg-primary transition-[width] duration-500"
                                      style={{ width: `${widthPercent}%` }}
                                    />
                                  </span>
                                  <span className="text-right text-sm font-semibold text-ink tabular-nums">
                                    {count}
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                          <p className="text-xs text-muted">
                            Total {kabarPosts.length} artikel tersimpan.
                          </p>
                          {allowedTabIds.has("kabar") && (
                            <button
                              type="button"
                              onClick={() => handleSelectTab("kabar")}
                              className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-control)] px-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
                            >
                              Kelola Kabar
                              <ChevronRight
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            </button>
                          )}
                        </div>
                      </Card>

                      {allowedTabIds.has("kabar") && (
                        <Card
                          reveal={false}
                          hoverLift={false}
                          className="space-y-4 p-5 sm:p-6"
                        >
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                            <div className="space-y-1">
                              <h2 className="font-heading text-lg font-bold text-ink">
                                Kabar Terbaru
                              </h2>
                              <p className="text-sm text-muted">
                                Artikel yang tampil di halaman Kabar dan
                                beranda.
                              </p>
                            </div>
                          </div>

                          {recentKabar.length === 0 ? (
                            <p className="rounded-[var(--radius-control)] border border-dashed border-line bg-cream/60 px-4 py-6 text-center text-sm text-muted">
                              Belum ada artikel kabar.
                            </p>
                          ) : (
                            <ul className="divide-y divide-line">
                              {recentKabar.map((post) => (
                                <li
                                  key={post.id ?? post.slug}
                                  className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                                >
                                  <div className="min-w-0 space-y-1.5">
                                    <p className="font-heading text-sm font-bold text-ink">
                                      {post.title}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <Badge
                                        variant="neutral"
                                        className="px-2 py-0.5 text-xs"
                                      >
                                        {post.category}
                                      </Badge>
                                      <Badge
                                        variant={
                                          post.status === "published"
                                            ? "primary-soft"
                                            : "neutral"
                                        }
                                        className="px-2 py-0.5 text-xs"
                                      >
                                        {post.status === "published"
                                          ? "Terbit"
                                          : "Draf"}
                                      </Badge>
                                      {post.isPinned && (
                                        <Badge
                                          variant="accent-soft"
                                          className="px-2 py-0.5 text-xs"
                                        >
                                          Disematkan
                                        </Badge>
                                      )}
                                    </div>
                                  </div>
                                  <span className="shrink-0 text-xs text-muted sm:text-right">
                                    {post.dateLabel}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </Card>
                      )}
                    </div>

                    <div className="space-y-5">
                      {quickTabs.length > 0 && (
                        <Card
                          reveal={false}
                          hoverLift={false}
                          className="space-y-4 p-5 sm:p-6"
                        >
                          <div className="space-y-1">
                            <h2 className="font-heading text-lg font-bold text-ink">
                              Akses Cepat
                            </h2>
                            <p className="text-sm text-muted">
                              Bagian yang paling sering diperbarui.
                            </p>
                          </div>
                          <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                            {quickTabs.map((tab) => {
                              const Icon = tab.icon;
                              return (
                                <button
                                  key={tab.id}
                                  type="button"
                                  onClick={() => handleSelectTab(tab.id)}
                                  className="group flex min-h-12 items-center gap-2.5 rounded-[var(--radius-control)] border border-line bg-cream/50 p-3 text-left transition-colors hover:border-primary/40 hover:bg-primary-soft/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
                                >
                                  <span
                                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-surface text-primary shadow-xs"
                                    aria-hidden="true"
                                  >
                                    <Icon
                                      className="h-4 w-4"
                                      strokeWidth={1.75}
                                    />
                                  </span>
                                  <span className="min-w-0 flex-1 text-sm font-semibold text-ink">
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
                        </Card>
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
                              <Activity
                                className="h-5 w-5"
                                strokeWidth={1.75}
                              />
                            </span>
                            <div className="space-y-0.5">
                              <h2 className="font-heading text-lg font-bold text-ink">
                                Aktivitas Terbaru
                              </h2>
                              <p className="text-xs text-muted">
                                Perubahan konten dan akun oleh pengurus (waktu
                                WIB).
                              </p>
                            </div>
                          </div>

                          {recentLogs.length === 0 ? (
                            <p className="rounded-[var(--radius-control)] border border-dashed border-line bg-cream/60 px-4 py-6 text-center text-sm text-muted">
                              Belum ada catatan aktivitas.
                            </p>
                          ) : (
                            <ol className="space-y-4 border-l border-line pl-4">
                              {recentLogs.map((log) => (
                                <li key={log.id} className="relative">
                                  <span
                                    className="absolute top-1.5 -left-[21px] h-2 w-2 rounded-full bg-primary"
                                    aria-hidden="true"
                                  />
                                  <p className="text-sm font-semibold break-words text-ink">
                                    {log.action}
                                  </p>
                                  <p className="mt-0.5 text-xs break-words text-muted">
                                    <span className="rounded bg-cream px-1.5 py-0.5 font-medium text-ink/80">
                                      {log.entityType}: {log.entityId}
                                    </span>{" "}
                                    oleh {log.userEmail}
                                  </p>
                                  <p className="mt-1 text-xs text-muted tabular-nums">
                                    {log.createdAt}
                                  </p>
                                </li>
                              ))}
                            </ol>
                          )}
                        </Card>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "hero" && (
                <HeroEditor
                  initialSite={siteBundle}
                  r2Configured={r2Configured}
                />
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
          </section>
        </main>
      </div>
    </div>
  );
}
