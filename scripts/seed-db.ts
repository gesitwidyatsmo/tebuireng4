import crypto from "node:crypto";
import path from "node:path";
import dotenv from "dotenv";
import { count, eq } from "drizzle-orm";
import { COMMITTEE_CONTACTS, WA_TEMPLATES } from "../src/data/contacts";
import { FAQ_ITEMS } from "../src/data/faq";
import {
  ALUMNI_INTERNAL_SMAIT,
  BIAYA_PENDAFTARAN,
  BROCHURE_TOTAL,
  FEE_ITEMS,
  FEE_TERMS,
  SYAHRIYAH_NOTE,
  SYAHRIYAH_PER_BULAN,
} from "../src/data/fees";
import { GALLERY_ITEMS, MAX_HOME_GALLERY_ITEMS } from "../src/data/gallery";
import { KABAR_ITEMS } from "../src/data/kabar";
import { PACKING_GUIDES } from "../src/data/packing";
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
} from "../src/data/ppdb";
import {
  ANNUAL_ACTIVITIES,
  DAILY_SCHEDULE,
  PROGRAMS,
  TRADISI_ITEMS,
  WEEKLY_ACTIVITIES,
} from "../src/data/schedule";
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
} from "../src/data/site";
import { MADRASAH_DINIYAH, UNITS } from "../src/data/units";
import { closeDb, getDb, isDatabaseConfigured } from "../src/db";
import {
  contacts,
  educationUnits,
  faqItems,
  feeConfig,
  feeItems,
  galleryItems,
  kabarPosts,
  packingGuides,
  programs,
  psbConfig,
  psbWaves,
  scheduleActivities,
  siteSettings,
  users,
} from "../src/db/schema";
import { hashPassword } from "../src/lib/auth/password";

dotenv.config({ path: path.resolve(".env.local") });
dotenv.config({ path: path.resolve(".env") });

async function seedSiteSettings(db: ReturnType<typeof getDb>) {
  const entries: Array<{ settingKey: string; valueJson: unknown }> = [
    { settingKey: "site_identity", valueJson: SITE },
    { settingKey: "social_links", valueJson: SOCIAL_LINKS },
    { settingKey: "hero_presets", valueJson: HERO_PRESETS },
    { settingKey: "hero_active_settings", valueJson: ACTIVE_HERO_SETTINGS },
    { settingKey: "hero_copy", valueJson: HERO_COPY },
    { settingKey: "closing_cta_copy", valueJson: CLOSING_CTA_COPY },
    { settingKey: "trust_bar_items", valueJson: TRUST_BAR_ITEMS },
    { settingKey: "why_us_items", valueJson: WHY_US_ITEMS },
    { settingKey: "facilities", valueJson: FACILITIES },
    { settingKey: "visi_misi", valueJson: VISI_MISI },
    { settingKey: "founding_history", valueJson: FOUNDING_HISTORY },
    { settingKey: "history_stats", valueJson: HISTORY_STATS },
    { settingKey: "site_media", valueJson: SITE_MEDIA },
    { settingKey: "madrasah_diniyah", valueJson: MADRASAH_DINIYAH },
    { settingKey: "tradisi_items", valueJson: TRADISI_ITEMS },
    { settingKey: "max_home_gallery_items", valueJson: MAX_HOME_GALLERY_ITEMS },
    {
      settingKey: "wa_templates",
      valueJson: {
        default: WA_TEMPLATES.default,
        unitPrefix:
          "Assalamu'alaikum, saya ingin bertanya tentang PSB Tebuireng 4 Al-Ishlah untuk jenjang",
        transferStudent: WA_TEMPLATES.transferStudent,
      },
    },
  ];

  for (const entry of entries) {
    await db
      .insert(siteSettings)
      .values(entry)
      .onDuplicateKeyUpdate({
        set: { valueJson: entry.valueJson },
      });
  }
}

async function seedUnits(db: ReturnType<typeof getDb>) {
  for (const [index, unit] of UNITS.entries()) {
    await db
      .insert(educationUnits)
      .values({
        slug: unit.slug,
        name: unit.name,
        shortName: unit.shortName,
        levelLabel: unit.levelLabel,
        targetAudience: unit.targetAudience,
        tagline: unit.tagline,
        summary: unit.summary,
        logoJson: unit.logo,
        heroImageJson: unit.heroImage,
        focusJson: [...unit.focus],
        curriculumFormal: unit.curriculum.formal,
        curriculumDiniyah: unit.curriculum.diniyah,
        legalitasJson: unit.legalitas,
        specialNote: unit.specialNote ?? null,
        sortOrder: index + 1,
      })
      .onDuplicateKeyUpdate({
        set: {
          name: unit.name,
          shortName: unit.shortName,
          levelLabel: unit.levelLabel,
          targetAudience: unit.targetAudience,
          tagline: unit.tagline,
          summary: unit.summary,
          logoJson: unit.logo,
          heroImageJson: unit.heroImage,
          focusJson: [...unit.focus],
          curriculumFormal: unit.curriculum.formal,
          curriculumDiniyah: unit.curriculum.diniyah,
          legalitasJson: unit.legalitas,
          specialNote: unit.specialNote ?? null,
          sortOrder: index + 1,
        },
      });
  }
}

async function seedPsbAndFees(db: ReturnType<typeof getDb>) {
  await db
    .insert(psbConfig)
    .values({
      id: 1,
      academicYear: ACADEMIC_YEAR,
      portalUrl: PSB_PORTAL_URL,
      formUrl: PSB_FORM_URL,
      statusUrl: PSB_STATUS_URL,
      paymentInfoJson: PAYMENT_INFO,
      offlineRegistrationJson: OFFLINE_REGISTRATION,
      transferStudentJson: TRANSFER_STUDENT_INFO,
      requirementsJson: [...REQUIREMENTS],
      stepsJson: [...PSB_STEPS],
    })
    .onDuplicateKeyUpdate({
      set: {
        academicYear: ACADEMIC_YEAR,
        portalUrl: PSB_PORTAL_URL,
        formUrl: PSB_FORM_URL,
        statusUrl: PSB_STATUS_URL,
        paymentInfoJson: PAYMENT_INFO,
        offlineRegistrationJson: OFFLINE_REGISTRATION,
        transferStudentJson: TRANSFER_STUDENT_INFO,
        requirementsJson: [...REQUIREMENTS],
        stepsJson: [...PSB_STEPS],
      },
    });

  for (const [index, wave] of GELOMBANG_LIST.entries()) {
    await db
      .insert(psbWaves)
      .values({
        id: wave.id,
        nama: wave.nama,
        daftarMulai: wave.daftarMulai,
        daftarSelesai: wave.daftarSelesai,
        tes: wave.tes,
        pengumuman: wave.pengumuman,
        daftarUlangJson: wave.daftarUlang,
        sortOrder: index + 1,
      })
      .onDuplicateKeyUpdate({
        set: {
          nama: wave.nama,
          daftarMulai: wave.daftarMulai,
          daftarSelesai: wave.daftarSelesai,
          tes: wave.tes,
          pengumuman: wave.pengumuman,
          daftarUlangJson: wave.daftarUlang,
          sortOrder: index + 1,
        },
      });
  }

  await db
    .insert(feeConfig)
    .values({
      id: 1,
      biayaPendaftaran: BIAYA_PENDAFTARAN,
      syahriyahPerBulan: SYAHRIYAH_PER_BULAN,
      syahriyahNote: SYAHRIYAH_NOTE,
      brochureTotalJson: BROCHURE_TOTAL,
      alumniInternalJson: ALUMNI_INTERNAL_SMAIT,
      feeTermsJson: [...FEE_TERMS],
    })
    .onDuplicateKeyUpdate({
      set: {
        biayaPendaftaran: BIAYA_PENDAFTARAN,
        syahriyahPerBulan: SYAHRIYAH_PER_BULAN,
        syahriyahNote: SYAHRIYAH_NOTE,
        brochureTotalJson: BROCHURE_TOTAL,
        alumniInternalJson: ALUMNI_INTERNAL_SMAIT,
        feeTermsJson: [...FEE_TERMS],
      },
    });

  const [{ total: existingFees }] = await db
    .select({ total: count() })
    .from(feeItems);
  if (existingFees === 0) {
    await db.insert(feeItems).values(
      FEE_ITEMS.map((item, index) => ({
        label: item.label,
        amountSmpit: item.amount.smpit ?? null,
        amountSmait: item.amount.smait ?? null,
        amountSalaf: item.amount.salaf ?? null,
        note: item.note ?? null,
        unconfirmedUnitsJson: item.unconfirmedUnits ?? null,
        sortOrder: index + 1,
      })),
    );
  }

  for (const guide of PACKING_GUIDES) {
    await db
      .insert(packingGuides)
      .values({
        gender: guide.id,
        label: guide.label,
        shortLabel: guide.shortLabel,
        summary: guide.summary,
        requiredItemsJson: guide.requiredItems,
        prohibitedItemsJson: guide.prohibitedItems,
      })
      .onDuplicateKeyUpdate({
        set: {
          label: guide.label,
          shortLabel: guide.shortLabel,
          summary: guide.summary,
          requiredItemsJson: guide.requiredItems,
          prohibitedItemsJson: guide.prohibitedItems,
        },
      });
  }
}

async function seedContactsAndContent(db: ReturnType<typeof getDb>) {
  const [{ total: existingContacts }] = await db
    .select({ total: count() })
    .from(contacts);
  if (existingContacts === 0) {
    await db.insert(contacts).values(
      COMMITTEE_CONTACTS.map((person, index) => ({
        name: person.name,
        role: person.role,
        phoneDisplay: person.phoneDisplay,
        waNumber: person.waNumber,
        isOfficialWebsiteWa: Boolean(person.isOfficialWebsiteWa),
        sortOrder: index + 1,
      })),
    );
  }

  for (const [index, item] of GALLERY_ITEMS.entries()) {
    await db
      .insert(galleryItems)
      .values({
        id: item.id,
        title: item.title,
        category: item.category,
        filterGroup: item.filterGroup,
        aspectClass: item.aspectClass,
        r2Key: null,
        imageSrc: item.image.src,
        width: item.image.width,
        height: item.image.height,
        alt: item.image.alt,
        isCutout: Boolean(item.image.isCutout),
        sortOrder: index + 1,
        isVisible: true,
      })
      .onDuplicateKeyUpdate({
        set: {
          title: item.title,
          category: item.category,
          filterGroup: item.filterGroup,
          aspectClass: item.aspectClass,
          imageSrc: item.image.src,
          width: item.image.width,
          height: item.image.height,
          alt: item.image.alt,
          isCutout: Boolean(item.image.isCutout),
          sortOrder: index + 1,
        },
      });
  }

  for (const [index, post] of KABAR_ITEMS.entries()) {
    await db
      .insert(kabarPosts)
      .values({
        slug: post.slug,
        title: post.title,
        category: post.category,
        dateLabel: post.dateLabel,
        excerpt: post.excerpt,
        contentJson: post.content,
        imageJson: post.image ?? null,
        actionLinkJson: post.actionLink ?? null,
        status: "published",
        isPinned: index === 0,
        publishedAt: new Date(),
      })
      .onDuplicateKeyUpdate({
        set: {
          title: post.title,
          category: post.category,
          dateLabel: post.dateLabel,
          excerpt: post.excerpt,
          contentJson: post.content,
          imageJson: post.image ?? null,
          actionLinkJson: post.actionLink ?? null,
        },
      });
  }

  const [{ total: existingSchedules }] = await db
    .select({ total: count() })
    .from(scheduleActivities);
  if (existingSchedules === 0) {
    await db.insert(scheduleActivities).values([
      ...DAILY_SCHEDULE.map((item, index) => ({
        kind: "daily" as const,
        timeLabel: item.time,
        activity: item.activity,
        isHighlight: Boolean(item.isHighlight),
        sortOrder: index + 1,
      })),
      ...WEEKLY_ACTIVITIES.map((activity, index) => ({
        kind: "weekly" as const,
        timeLabel: null,
        activity,
        isHighlight: false,
        sortOrder: index + 1,
      })),
      ...ANNUAL_ACTIVITIES.map((activity, index) => ({
        kind: "annual" as const,
        timeLabel: null,
        activity,
        isHighlight: false,
        sortOrder: index + 1,
      })),
    ]);
  }

  const [{ total: existingPrograms }] = await db
    .select({ total: count() })
    .from(programs);
  if (existingPrograms === 0) {
    await db.insert(programs).values(
      PROGRAMS.map((program, index) => ({
        title: program.title,
        category: program.category,
        description: program.description,
        imageJson: program.image ?? null,
        sortOrder: index + 1,
      })),
    );
  }

  const [{ total: existingFaqs }] = await db
    .select({ total: count() })
    .from(faqItems);
  if (existingFaqs === 0) {
    await db.insert(faqItems).values(
      FAQ_ITEMS.map((item, index) => ({
        question: item.question,
        answer: item.answer,
        scope: item.scope,
        sortOrder: index + 1,
      })),
    );
  }
}

async function seedSuperAdmin(db: ReturnType<typeof getDb>) {
  const email = process.env.ADMIN_SEED_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_SEED_PASSWORD?.trim();
  const name =
    process.env.ADMIN_SEED_NAME?.trim() || "Pengurus Inti Tebuireng 4";

  if (!email || !password) {
    console.warn(
      "[seed] ADMIN_SEED_EMAIL / ADMIN_SEED_PASSWORD belum diisi; pembuatan akun super_admin dilewati.",
    );
    return;
  }

  const existing = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existing.length > 0) {
    console.log(`[seed] Akun super_admin (${email}) sudah ada.`);
    return;
  }

  const passwordHash = await hashPassword(password);
  await db.insert(users).values({
    id: crypto.randomUUID(),
    name,
    email,
    passwordHash,
    role: "super_admin",
    isActive: true,
  });

  console.log(`[seed] Akun super_admin (${email}) berhasil dibuat.`);
}

async function main() {
  if (!isDatabaseConfigured()) {
    throw new Error(
      "DATABASE_URL belum diatur. Isi .env.local sebelum menjalankan npm run db:seed.",
    );
  }

  const db = getDb();
  await seedSiteSettings(db);
  await seedUnits(db);
  await seedPsbAndFees(db);
  await seedContactsAndContent(db);
  await seedSuperAdmin(db);

  console.log("[seed] Seluruh data awal Tebuireng 4 berhasil disinkronkan.");
}

main()
  .catch((error) => {
    console.error("[seed] Gagal menjalankan seed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDb();
  });
