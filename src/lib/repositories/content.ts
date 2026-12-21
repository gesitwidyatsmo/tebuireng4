import { asc, desc, eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import {
  COMMITTEE_CONTACTS,
  OFFICIAL_WHATSAPP,
  type ContactPerson,
} from "@/data/contacts";
import { FAQ_ITEMS, type FaqItem } from "@/data/faq";
import {
  ALUMNI_INTERNAL_SMAIT,
  BIAYA_PENDAFTARAN,
  BROCHURE_TOTAL,
  FEE_ITEMS,
  FEE_TERMS,
  SYAHRIYAH_NOTE,
  SYAHRIYAH_PER_BULAN,
  type FeeItem,
} from "@/data/fees";
import {
  GALLERY_ITEMS,
  MAX_HOME_GALLERY_ITEMS,
  type GalleryItem,
} from "@/data/gallery";
import { KABAR_ITEMS, type KabarItem } from "@/data/kabar";
import { PACKING_GUIDES, type PackingGuide } from "@/data/packing";
import {
  ACADEMIC_YEAR,
  GELOMBANG_LIST,
  OFFLINE_REGISTRATION,
  PAYMENT_INFO,
  PSB_FORM_URL,
  PSB_PORTAL_URL,
  PSB_STATUS_URL,
  PSB_STEPS,
  REQUIREMENTS,
  TRANSFER_STUDENT_INFO,
  type Gelombang,
  type PsbStep,
  type RequirementItem,
} from "@/data/ppdb";
import {
  ANNUAL_ACTIVITIES,
  DAILY_SCHEDULE,
  PROGRAMS,
  TRADISI_ITEMS,
  WEEKLY_ACTIVITIES,
  type DailyActivity,
  type ProgramItem,
  type TraditionItem,
} from "@/data/schedule";
import {
  ACTIVE_HERO_SETTINGS,
  CLOSING_CTA_COPY,
  FACILITIES,
  FOUNDING_HISTORY,
  HERO_COPY,
  HERO_PRESETS,
  HISTORY_STATS,
  SITE,
  SITE_MEDIA,
  SOCIAL_LINKS,
  TRUST_BAR_ITEMS,
  VISI_MISI,
  WHY_US_ITEMS,
  type HeroDisplayMode,
  type HeroDisplaySettings,
  type SocialLink,
} from "@/data/site";
import {
  MADRASAH_DINIYAH,
  UNITS,
  type EducationUnit,
  type UnitSlug,
} from "@/data/units";
import { getDb, isDatabaseConfigured } from "@/db";
import {
  contacts,
  educationUnits,
  faqItems,
  feeConfig,
  feeItems,
  galleryItems,
  kabarPosts,
  leadershipProfiles,
  packingGuides,
  programs,
  psbConfig,
  psbWaves,
  scheduleActivities,
  siteSettings,
  testimonials,
  type AlumniInternalJson,
  type MediaJson,
  type PsbOfflineInfoJson,
  type PsbPaymentInfoJson,
  type PsbTransferStudentJson,
} from "@/db/schema";
import { CACHE_TAGS } from "@/lib/cache";

export interface SiteIdentityData {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  establishedDate: string;
  inauguratedBy: string;
  kemenagPermit: string;
  kemenagPermitDate: string;
  nspp: string;
  yayasan: string;
  address: {
    street: string;
    district: string;
    regency: string;
    province: string;
    full: string;
    psbOffice: string;
    mapsSearchUrl: string;
    mapsEmbedUrl: string;
  };
  copyrightYear: number;
}

export interface HeroCopyData {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
}

export interface ClosingCtaCopyData {
  eyebrow: string;
  headline: string;
  description: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
}

export interface SiteContentBundle {
  site: SiteIdentityData;
  socialLinks: SocialLink[];
  heroPresets: Record<HeroDisplayMode, HeroDisplaySettings>;
  heroSettings: HeroDisplaySettings;
  heroCopy: HeroCopyData;
  closingCta: ClosingCtaCopyData;
  trustBarItems: Array<{ title: string; detail: string }>;
  whyUsItems: Array<{ title: string; description: string }>;
  facilities: string[];
  visiMisi: {
    visi: string;
    misi: string[];
    tujuan: string[];
  };
  foundingHistory: {
    lead: string;
    milestones: Array<{ date: string; title: string; description: string }>;
  };
  historyStats: typeof HISTORY_STATS;
  siteMedia: typeof SITE_MEDIA;
  madrasahDiniyah: {
    name: string;
    summary: string;
    subjects: string[];
  };
  tradisiItems: TraditionItem[];
  maxHomeGalleryItems: number;
}

export interface PsbDataBundle {
  academicYear: string;
  portalUrl: string;
  formUrl: string;
  statusUrl: string;
  paymentInfo: PsbPaymentInfoJson;
  offlineRegistration: PsbOfflineInfoJson;
  transferStudentInfo: PsbTransferStudentJson;
  requirements: RequirementItem[];
  steps: PsbStep[];
  waves: Gelombang[];
}

export interface FeeDataBundle {
  items: FeeItem[];
  brochureTotal: Record<UnitSlug, number>;
  biayaPendaftaran: number;
  syahriyahPerBulan: number;
  syahriyahNote: string;
  alumniInternalSmait: AlumniInternalJson;
  feeTerms: string[];
}

export interface ContactsBundle {
  officialWhatsapp: ContactPerson;
  committeeContacts: ContactPerson[];
}

export interface KabarPostRecord extends KabarItem {
  id?: number;
  status: "draft" | "published";
  isPinned: boolean;
}

export interface GalleryItemRecord extends GalleryItem {
  r2Key?: string | null;
  sortOrder: number;
  isVisible: boolean;
}

export interface ScheduleBundle {
  daily: DailyActivity[];
  weekly: string[];
  annual: string[];
  programs: ProgramItem[];
}

export interface LeadershipRecord {
  id: number;
  name: string;
  role: string;
  unitSlug: UnitSlug | null;
  bio: string | null;
  photo: MediaJson | null;
  isVisible: boolean;
}

export interface TestimonialRecord {
  id: number;
  authorName: string;
  relationLabel: string;
  city: string | null;
  quote: string;
  verified: boolean;
  isVisible: boolean;
}

function getDefaultSiteBundle(): SiteContentBundle {
  return {
    site: {
      ...SITE,
      address: { ...SITE.address },
    },
    socialLinks: [...SOCIAL_LINKS],
    heroPresets: HERO_PRESETS,
    heroSettings: ACTIVE_HERO_SETTINGS,
    heroCopy: { ...HERO_COPY },
    closingCta: { ...CLOSING_CTA_COPY },
    trustBarItems: TRUST_BAR_ITEMS.map((i) => ({ ...i })),
    whyUsItems: WHY_US_ITEMS.map((i) => ({ ...i })),
    facilities: [...FACILITIES],
    visiMisi: {
      visi: VISI_MISI.visi,
      misi: [...VISI_MISI.misi],
      tujuan: [...VISI_MISI.tujuan],
    },
    foundingHistory: {
      lead: FOUNDING_HISTORY.lead,
      milestones: FOUNDING_HISTORY.milestones.map((m) => ({ ...m })),
    },
    historyStats: HISTORY_STATS,
    siteMedia: SITE_MEDIA,
    madrasahDiniyah: {
      name: MADRASAH_DINIYAH.name,
      summary: MADRASAH_DINIYAH.summary,
      subjects: [...MADRASAH_DINIYAH.subjects],
    },
    tradisiItems: TRADISI_ITEMS,
    maxHomeGalleryItems: MAX_HOME_GALLERY_ITEMS,
  };
}

export const getSiteContent = unstable_cache(
  async (): Promise<SiteContentBundle> => {
    const fallback = getDefaultSiteBundle();
    if (!isDatabaseConfigured()) return fallback;

    try {
      const db = getDb();
      const rows = await db.select().from(siteSettings);
      if (rows.length === 0) return fallback;

      const map = new Map(rows.map((r) => [r.settingKey, r.valueJson]));
      return {
        site:
          (map.get("site_identity") as SiteIdentityData | undefined) ??
          fallback.site,
        socialLinks:
          (map.get("social_links") as SocialLink[] | undefined) ??
          fallback.socialLinks,
        heroPresets:
          (map.get("hero_presets") as
            | Record<HeroDisplayMode, HeroDisplaySettings>
            | undefined) ?? fallback.heroPresets,
        heroSettings:
          (map.get("hero_active_settings") as
            | HeroDisplaySettings
            | undefined) ?? fallback.heroSettings,
        heroCopy:
          (map.get("hero_copy") as HeroCopyData | undefined) ??
          fallback.heroCopy,
        closingCta:
          (map.get("closing_cta_copy") as ClosingCtaCopyData | undefined) ??
          fallback.closingCta,
        trustBarItems:
          (map.get("trust_bar_items") as
            | Array<{ title: string; detail: string }>
            | undefined) ?? fallback.trustBarItems,
        whyUsItems:
          (map.get("why_us_items") as
            | Array<{ title: string; description: string }>
            | undefined) ?? fallback.whyUsItems,
        facilities:
          (map.get("facilities") as string[] | undefined) ??
          fallback.facilities,
        visiMisi:
          (map.get("visi_misi") as SiteContentBundle["visiMisi"] | undefined) ??
          fallback.visiMisi,
        foundingHistory:
          (map.get("founding_history") as
            | SiteContentBundle["foundingHistory"]
            | undefined) ?? fallback.foundingHistory,
        historyStats:
          (map.get("history_stats") as typeof HISTORY_STATS | undefined) ??
          fallback.historyStats,
        siteMedia:
          (map.get("site_media") as typeof SITE_MEDIA | undefined) ??
          fallback.siteMedia,
        madrasahDiniyah:
          (map.get("madrasah_diniyah") as
            | SiteContentBundle["madrasahDiniyah"]
            | undefined) ?? fallback.madrasahDiniyah,
        tradisiItems:
          (map.get("tradisi_items") as TraditionItem[] | undefined) ??
          fallback.tradisiItems,
        maxHomeGalleryItems:
          (map.get("max_home_gallery_items") as number | undefined) ??
          fallback.maxHomeGalleryItems,
      };
    } catch (error) {
      console.error("[repo:site] Fallback ke src/data/site.ts:", error);
      return fallback;
    }
  },
  ["repo-site-content"],
  { tags: [CACHE_TAGS.site], revalidate: 3600 },
);

export const getUnitsData = unstable_cache(
  async (): Promise<EducationUnit[]> => {
    if (!isDatabaseConfigured()) return UNITS;
    try {
      const db = getDb();
      const rows = await db
        .select()
        .from(educationUnits)
        .orderBy(asc(educationUnits.sortOrder));
      if (rows.length === 0) return UNITS;

      return rows.map((row) => ({
        slug: row.slug,
        name: row.name,
        shortName: row.shortName,
        levelLabel: row.levelLabel,
        targetAudience: row.targetAudience,
        tagline: row.tagline,
        summary: row.summary,
        logo: row.logoJson,
        heroImage: row.heroImageJson,
        focus: row.focusJson,
        curriculum: {
          formal: row.curriculumFormal,
          diniyah: row.curriculumDiniyah,
        },
        legalitas: row.legalitasJson,
        specialNote: row.specialNote ?? undefined,
      }));
    } catch (error) {
      console.error("[repo:units] Fallback ke src/data/units.ts:", error);
      return UNITS;
    }
  },
  ["repo-units-data"],
  { tags: [CACHE_TAGS.units], revalidate: 3600 },
);

export async function getUnitDataBySlug(
  slug: string,
): Promise<EducationUnit | undefined> {
  const units = await getUnitsData();
  return units.find((u) => u.slug === slug);
}

export const getPsbData = unstable_cache(
  async (): Promise<PsbDataBundle> => {
    const fallback: PsbDataBundle = {
      academicYear: ACADEMIC_YEAR,
      portalUrl: PSB_PORTAL_URL,
      formUrl: PSB_FORM_URL,
      statusUrl: PSB_STATUS_URL,
      paymentInfo: { ...PAYMENT_INFO },
      offlineRegistration: { ...OFFLINE_REGISTRATION },
      transferStudentInfo: { ...TRANSFER_STUDENT_INFO },
      requirements: REQUIREMENTS,
      steps: PSB_STEPS,
      waves: GELOMBANG_LIST,
    };

    if (!isDatabaseConfigured()) return fallback;

    try {
      const db = getDb();
      const [configRows, waveRows] = await Promise.all([
        db.select().from(psbConfig).limit(1),
        db.select().from(psbWaves).orderBy(asc(psbWaves.sortOrder)),
      ]);

      const cfg = configRows[0];
      return {
        academicYear: cfg?.academicYear ?? fallback.academicYear,
        portalUrl: cfg?.portalUrl ?? fallback.portalUrl,
        formUrl: cfg?.formUrl ?? fallback.formUrl,
        statusUrl: cfg?.statusUrl ?? fallback.statusUrl,
        paymentInfo: cfg?.paymentInfoJson ?? fallback.paymentInfo,
        offlineRegistration:
          cfg?.offlineRegistrationJson ?? fallback.offlineRegistration,
        transferStudentInfo:
          cfg?.transferStudentJson ?? fallback.transferStudentInfo,
        requirements: cfg?.requirementsJson ?? fallback.requirements,
        steps: cfg?.stepsJson ?? fallback.steps,
        waves:
          waveRows.length > 0
            ? waveRows.map((w) => ({
                id: w.id as Gelombang["id"],
                nama: w.nama,
                daftarMulai: w.daftarMulai,
                daftarSelesai: w.daftarSelesai,
                tes: w.tes,
                pengumuman: w.pengumuman,
                daftarUlang: w.daftarUlangJson ?? null,
              }))
            : fallback.waves,
      };
    } catch (error) {
      console.error("[repo:psb] Fallback ke src/data/ppdb.ts:", error);
      return fallback;
    }
  },
  ["repo-psb-data"],
  { tags: [CACHE_TAGS.psb], revalidate: 3600 },
);

export const getFeesData = unstable_cache(
  async (): Promise<FeeDataBundle> => {
    const fallback: FeeDataBundle = {
      items: FEE_ITEMS,
      brochureTotal: BROCHURE_TOTAL,
      biayaPendaftaran: BIAYA_PENDAFTARAN,
      syahriyahPerBulan: SYAHRIYAH_PER_BULAN,
      syahriyahNote: SYAHRIYAH_NOTE,
      alumniInternalSmait: { ...ALUMNI_INTERNAL_SMAIT },
      feeTerms: FEE_TERMS,
    };

    if (!isDatabaseConfigured()) return fallback;

    try {
      const db = getDb();
      const [cfgRows, itemRows] = await Promise.all([
        db.select().from(feeConfig).limit(1),
        db.select().from(feeItems).orderBy(asc(feeItems.sortOrder)),
      ]);

      const cfg = cfgRows[0];
      const mappedItems: FeeItem[] =
        itemRows.length > 0
          ? itemRows.map((row) => {
              const amount: Partial<Record<UnitSlug, number>> = {};
              if (row.amountSmpit !== null) amount.smpit = row.amountSmpit;
              if (row.amountSmait !== null) amount.smait = row.amountSmait;
              if (row.amountSalaf !== null) amount.salaf = row.amountSalaf;
              return {
                label: row.label,
                amount,
                note: row.note ?? undefined,
                unconfirmedUnits: row.unconfirmedUnitsJson ?? undefined,
              };
            })
          : fallback.items;

      return {
        items: mappedItems,
        brochureTotal: cfg?.brochureTotalJson ?? fallback.brochureTotal,
        biayaPendaftaran: cfg?.biayaPendaftaran ?? fallback.biayaPendaftaran,
        syahriyahPerBulan: cfg?.syahriyahPerBulan ?? fallback.syahriyahPerBulan,
        syahriyahNote: cfg?.syahriyahNote ?? fallback.syahriyahNote,
        alumniInternalSmait:
          cfg?.alumniInternalJson ?? fallback.alumniInternalSmait,
        feeTerms: cfg?.feeTermsJson ?? fallback.feeTerms,
      };
    } catch (error) {
      console.error("[repo:fees] Fallback ke src/data/fees.ts:", error);
      return fallback;
    }
  },
  ["repo-fees-data"],
  { tags: [CACHE_TAGS.fees], revalidate: 3600 },
);

export const getPackingGuidesData = unstable_cache(
  async (): Promise<PackingGuide[]> => {
    if (!isDatabaseConfigured()) return PACKING_GUIDES;
    try {
      const db = getDb();
      const rows = await db.select().from(packingGuides);
      if (rows.length === 0) return PACKING_GUIDES;

      return rows.map((r) => ({
        id: r.gender,
        label: r.label,
        shortLabel: r.shortLabel,
        summary: r.summary,
        requiredItems: r.requiredItemsJson,
        prohibitedItems: r.prohibitedItemsJson,
      }));
    } catch (error) {
      console.error("[repo:packing] Fallback ke src/data/packing.ts:", error);
      return PACKING_GUIDES;
    }
  },
  ["repo-packing-data"],
  { tags: [CACHE_TAGS.packing], revalidate: 3600 },
);

export const getContactsData = unstable_cache(
  async (): Promise<ContactsBundle> => {
    const fallback: ContactsBundle = {
      officialWhatsapp: OFFICIAL_WHATSAPP,
      committeeContacts: COMMITTEE_CONTACTS,
    };

    if (!isDatabaseConfigured()) return fallback;
    try {
      const db = getDb();
      const rows = await db
        .select()
        .from(contacts)
        .orderBy(asc(contacts.sortOrder));
      if (rows.length === 0) return fallback;

      const list: ContactPerson[] = rows.map((r) => ({
        name: r.name,
        role: r.role,
        phoneDisplay: r.phoneDisplay,
        waNumber: r.waNumber,
        isOfficialWebsiteWa: r.isOfficialWebsiteWa,
      }));
      const official =
        list.find((c) => c.isOfficialWebsiteWa) ?? list[0] ?? OFFICIAL_WHATSAPP;

      return {
        officialWhatsapp: official,
        committeeContacts: list,
      };
    } catch (error) {
      console.error("[repo:contacts] Fallback ke src/data/contacts.ts:", error);
      return fallback;
    }
  },
  ["repo-contacts-data"],
  { tags: [CACHE_TAGS.contacts], revalidate: 3600 },
);

export const getPublishedKabarPosts = unstable_cache(
  async (): Promise<KabarPostRecord[]> => {
    const fallback: KabarPostRecord[] = KABAR_ITEMS.map((item, idx) => ({
      ...item,
      status: "published",
      isPinned: idx === 0,
    }));

    if (!isDatabaseConfigured()) return fallback;
    try {
      const db = getDb();
      const rows = await db
        .select()
        .from(kabarPosts)
        .where(eq(kabarPosts.status, "published"))
        .orderBy(desc(kabarPosts.isPinned), desc(kabarPosts.id));
      if (rows.length === 0) return fallback;

      return rows.map((row) => ({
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
    } catch (error) {
      console.error("[repo:kabar] Fallback ke src/data/kabar.ts:", error);
      return fallback;
    }
  },
  ["repo-kabar-published"],
  { tags: [CACHE_TAGS.kabar], revalidate: 3600 },
);

export async function getPublishedKabarBySlug(
  slug: string,
): Promise<KabarPostRecord | undefined> {
  const posts = await getPublishedKabarPosts();
  return posts.find((p) => p.slug === slug);
}

export const getVisibleGalleryItems = unstable_cache(
  async (): Promise<GalleryItemRecord[]> => {
    const fallback: GalleryItemRecord[] = GALLERY_ITEMS.map((item, index) => ({
      ...item,
      sortOrder: index + 1,
      isVisible: true,
    }));

    if (!isDatabaseConfigured()) return fallback;
    try {
      const db = getDb();
      const rows = await db
        .select()
        .from(galleryItems)
        .where(eq(galleryItems.isVisible, true))
        .orderBy(asc(galleryItems.sortOrder));
      if (rows.length === 0) return fallback;

      return rows.map((row) => ({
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
    } catch (error) {
      console.error("[repo:gallery] Fallback ke src/data/gallery.ts:", error);
      return fallback;
    }
  },
  ["repo-gallery-visible"],
  { tags: [CACHE_TAGS.gallery], revalidate: 3600 },
);

export const getScheduleData = unstable_cache(
  async (): Promise<ScheduleBundle> => {
    const fallback: ScheduleBundle = {
      daily: DAILY_SCHEDULE,
      weekly: WEEKLY_ACTIVITIES,
      annual: ANNUAL_ACTIVITIES,
      programs: PROGRAMS,
    };

    if (!isDatabaseConfigured()) return fallback;
    try {
      const db = getDb();
      const [actRows, progRows] = await Promise.all([
        db
          .select()
          .from(scheduleActivities)
          .orderBy(asc(scheduleActivities.sortOrder)),
        db.select().from(programs).orderBy(asc(programs.sortOrder)),
      ]);

      const daily = actRows
        .filter((r) => r.kind === "daily")
        .map((r) => ({
          time: r.timeLabel ?? "",
          activity: r.activity,
          isHighlight: r.isHighlight,
        }));
      const weekly = actRows
        .filter((r) => r.kind === "weekly")
        .map((r) => r.activity);
      const annual = actRows
        .filter((r) => r.kind === "annual")
        .map((r) => r.activity);

      return {
        daily: daily.length > 0 ? daily : fallback.daily,
        weekly: weekly.length > 0 ? weekly : fallback.weekly,
        annual: annual.length > 0 ? annual : fallback.annual,
        programs:
          progRows.length > 0
            ? progRows.map((p) => ({
                title: p.title,
                category: p.category,
                description: p.description,
                image: p.imageJson ?? undefined,
              }))
            : fallback.programs,
      };
    } catch (error) {
      console.error("[repo:schedule] Fallback ke src/data/schedule.ts:", error);
      return fallback;
    }
  },
  ["repo-schedule-data"],
  { tags: [CACHE_TAGS.schedule], revalidate: 3600 },
);

export const getFaqData = unstable_cache(
  async (): Promise<FaqItem[]> => {
    if (!isDatabaseConfigured()) return FAQ_ITEMS;
    try {
      const db = getDb();
      const rows = await db
        .select()
        .from(faqItems)
        .orderBy(asc(faqItems.sortOrder));
      if (rows.length === 0) return FAQ_ITEMS;

      return rows.map((r) => ({
        question: r.question,
        answer: r.answer,
        scope: r.scope,
      }));
    } catch (error) {
      console.error("[repo:faq] Fallback ke src/data/faq.ts:", error);
      return FAQ_ITEMS;
    }
  },
  ["repo-faq-data"],
  { tags: [CACHE_TAGS.faq], revalidate: 3600 },
);

export const getVisibleLeadershipProfiles = unstable_cache(
  async (): Promise<LeadershipRecord[]> => {
    if (!isDatabaseConfigured()) return [];
    try {
      const db = getDb();
      const rows = await db
        .select()
        .from(leadershipProfiles)
        .where(eq(leadershipProfiles.isVisible, true))
        .orderBy(asc(leadershipProfiles.sortOrder));

      return rows.map((r) => ({
        id: r.id,
        name: r.name,
        role: r.role,
        unitSlug: r.unitSlug,
        bio: r.bio,
        photo: r.photoJson,
        isVisible: r.isVisible,
      }));
    } catch (error) {
      console.error("[repo:leaders] Error:", error);
      return [];
    }
  },
  ["repo-leaders-visible"],
  { tags: [CACHE_TAGS.leaders], revalidate: 3600 },
);

export const getVisibleTestimonials = unstable_cache(
  async (): Promise<TestimonialRecord[]> => {
    if (!isDatabaseConfigured()) return [];
    try {
      const db = getDb();
      const rows = await db
        .select()
        .from(testimonials)
        .where(eq(testimonials.isVisible, true))
        .orderBy(asc(testimonials.sortOrder));

      return rows.map((r) => ({
        id: r.id,
        authorName: r.authorName,
        relationLabel: r.relationLabel,
        city: r.city,
        quote: r.quote,
        verified: r.verified,
        isVisible: r.isVisible,
      }));
    } catch (error) {
      console.error("[repo:testimonials] Error:", error);
      return [];
    }
  },
  ["repo-testimonials-visible"],
  { tags: [CACHE_TAGS.testimonials], revalidate: 3600 },
);
