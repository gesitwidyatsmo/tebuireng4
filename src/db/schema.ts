import {
  boolean,
  index,
  int,
  json,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/mysql-core";
import type { KabarImage } from "@/data/kabar";
import type { PackingItem } from "@/data/packing";
import type { PsbStep, RequirementItem } from "@/data/ppdb";
import type { ProgramImage } from "@/data/schedule";
import type { UnitImage, UnitLogo, UnitSlug, VerifiableField } from "@/data/units";

export type AdminRole = "super_admin" | "admin_psb" | "admin_humas";

export interface UnitLegalitasJson {
  sk: string | null;
  dpmptsp?: string | null;
  npsn: VerifiableField | null;
  accreditation: VerifiableField | null;
  foundedYear?: number;
}

export interface PsbPaymentInfoJson {
  registrationFee: number;
  bank: string;
  accountNumber: string;
  accountHolder: string;
  confirmationName: string;
  confirmationPhone: string;
  confirmationWaNumber: string;
}

export interface PsbOfflineInfoJson {
  days: string;
  hours: string;
  location: string;
  secretariat: string;
  note: string;
}

export interface PsbTransferStudentJson {
  title: string;
  instruction: string;
}

export interface AlumniInternalJson {
  amount: number;
  verified: boolean;
  note: string;
}

export interface KabarActionLinkJson {
  label: string;
  href: string;
}

export interface MediaJson {
  src: string;
  width: number;
  height: number;
  alt: string;
  r2Key?: string;
}

// ==========================================
// 1. Auth, Session, Rate Limit & Audit Log
// ==========================================

export const users = mysqlTable(
  "users",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    name: varchar("name", { length: 120 }).notNull(),
    email: varchar("email", { length: 191 }).notNull(),
    passwordHash: varchar("password_hash", { length: 255 }).notNull(),
    role: mysqlEnum("role", ["super_admin", "admin_psb", "admin_humas"])
      .notNull()
      .default("admin_humas"),
    isActive: boolean("is_active").notNull().default(true),
    lastLoginAt: timestamp("last_login_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
  },
  (table) => [uniqueIndex("users_email_idx").on(table.email)],
);

export const sessions = mysqlTable(
  "sessions",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    userId: varchar("user_id", { length: 36 })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    tokenHash: varchar("token_hash", { length: 64 }).notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    ipAddress: varchar("ip_address", { length: 64 }),
    userAgent: varchar("user_agent", { length: 255 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("sessions_token_hash_idx").on(table.tokenHash),
    index("sessions_user_id_idx").on(table.userId),
    index("sessions_expires_at_idx").on(table.expiresAt),
  ],
);

export const loginAttempts = mysqlTable(
  "login_attempts",
  {
    id: int("id").autoincrement().primaryKey(),
    identifier: varchar("identifier", { length: 191 }).notNull(),
    attempts: int("attempts").notNull().default(0),
    lockedUntil: timestamp("locked_until"),
    updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
  },
  (table) => [uniqueIndex("login_attempts_identifier_idx").on(table.identifier)],
);

export const auditLogs = mysqlTable(
  "audit_logs",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: varchar("user_id", { length: 36 }).references(() => users.id, {
      onDelete: "set null",
    }),
    userEmail: varchar("user_email", { length: 191 }).notNull(),
    action: varchar("action", { length: 64 }).notNull(),
    entityType: varchar("entity_type", { length: 64 }).notNull(),
    entityId: varchar("entity_id", { length: 191 }).notNull(),
    beforeJson: json("before_json").$type<unknown>(),
    afterJson: json("after_json").$type<unknown>(),
    ipAddress: varchar("ip_address", { length: 64 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => [
    index("audit_logs_entity_idx").on(table.entityType, table.entityId),
    index("audit_logs_created_at_idx").on(table.createdAt),
  ],
);

// ==========================================
// 2. Pengaturan Situs Global (JSON per key)
// ==========================================

export const siteSettings = mysqlTable("site_settings", {
  settingKey: varchar("setting_key", { length: 100 }).primaryKey(),
  valueJson: json("value_json").$type<unknown>().notNull(),
  updatedBy: varchar("updated_by", { length: 36 }).references(() => users.id, {
    onDelete: "set null",
  }),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

// ==========================================
// 3. Jenjang Pendidikan & Legalitas
// ==========================================

export const educationUnits = mysqlTable("education_units", {
  slug: varchar("slug", { length: 32 }).$type<UnitSlug>().primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  shortName: varchar("short_name", { length: 40 }).notNull(),
  levelLabel: varchar("level_label", { length: 120 }).notNull(),
  targetAudience: varchar("target_audience", { length: 160 }).notNull(),
  tagline: text("tagline").notNull(),
  summary: text("summary").notNull(),
  logoJson: json("logo_json").$type<UnitLogo>().notNull(),
  heroImageJson: json("hero_image_json").$type<UnitImage>().notNull(),
  focusJson: json("focus_json").$type<string[]>().notNull(),
  curriculumFormal: text("curriculum_formal").notNull(),
  curriculumDiniyah: text("curriculum_diniyah").notNull(),
  legalitasJson: json("legalitas_json").$type<UnitLegalitasJson>().notNull(),
  specialNote: text("special_note"),
  sortOrder: int("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

// ==========================================
// 4. PSB, Gelombang, Biaya & Perlengkapan
// ==========================================

export const psbConfig = mysqlTable("psb_config", {
  id: int("id").primaryKey(),
  academicYear: varchar("academic_year", { length: 32 }).notNull(),
  portalUrl: varchar("portal_url", { length: 255 }).notNull(),
  formUrl: varchar("form_url", { length: 255 }).notNull(),
  statusUrl: varchar("status_url", { length: 255 }).notNull(),
  paymentInfoJson: json("payment_info_json")
    .$type<PsbPaymentInfoJson>()
    .notNull(),
  offlineRegistrationJson: json("offline_registration_json")
    .$type<PsbOfflineInfoJson>()
    .notNull(),
  transferStudentJson: json("transfer_student_json")
    .$type<PsbTransferStudentJson>()
    .notNull(),
  requirementsJson: json("requirements_json")
    .$type<RequirementItem[]>()
    .notNull(),
  stepsJson: json("steps_json").$type<PsbStep[]>().notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

export const psbWaves = mysqlTable("psb_waves", {
  id: varchar("id", { length: 64 }).primaryKey(),
  nama: varchar("nama", { length: 80 }).notNull(),
  daftarMulai: varchar("daftar_mulai", { length: 10 }).notNull(),
  daftarSelesai: varchar("daftar_selesai", { length: 10 }).notNull(),
  tes: varchar("tes", { length: 10 }).notNull(),
  pengumuman: varchar("pengumuman", { length: 10 }).notNull(),
  daftarUlangJson: json("daftar_ulang_json").$type<{
    mulai: string;
    selesai: string;
  } | null>(),
  sortOrder: int("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

export const feeItems = mysqlTable("fee_items", {
  id: int("id").autoincrement().primaryKey(),
  label: varchar("label", { length: 120 }).notNull(),
  amountSmpit: int("amount_smpit"),
  amountSmait: int("amount_smait"),
  amountSalaf: int("amount_salaf"),
  note: varchar("note", { length: 255 }),
  unconfirmedUnitsJson: json("unconfirmed_units_json").$type<UnitSlug[] | null>(),
  sortOrder: int("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

export const feeConfig = mysqlTable("fee_config", {
  id: int("id").primaryKey(),
  biayaPendaftaran: int("biaya_pendaftaran").notNull(),
  syahriyahPerBulan: int("syahriyah_per_bulan").notNull(),
  syahriyahNote: text("syahriyah_note").notNull(),
  brochureTotalJson: json("brochure_total_json")
    .$type<Record<UnitSlug, number>>()
    .notNull(),
  alumniInternalJson: json("alumni_internal_json")
    .$type<AlumniInternalJson>()
    .notNull(),
  feeTermsJson: json("fee_terms_json").$type<string[]>().notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

export const packingGuides = mysqlTable("packing_guides", {
  gender: mysqlEnum("gender", ["putra", "putri"]).primaryKey(),
  label: varchar("label", { length: 60 }).notNull(),
  shortLabel: varchar("short_label", { length: 20 }).notNull(),
  summary: text("summary").notNull(),
  requiredItemsJson: json("required_items_json").$type<PackingItem[]>().notNull(),
  prohibitedItemsJson: json("prohibited_items_json").$type<string[]>().notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

// ==========================================
// 5. Kontak Panitia
// ==========================================

export const contacts = mysqlTable("contacts", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  role: varchar("role", { length: 120 }).notNull(),
  phoneDisplay: varchar("phone_display", { length: 40 }).notNull(),
  waNumber: varchar("wa_number", { length: 32 }).notNull(),
  isOfficialWebsiteWa: boolean("is_official_website_wa").notNull().default(false),
  sortOrder: int("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

// ==========================================
// 6. Kabar & Galeri (Cloudflare R2)
// ==========================================

export const kabarPosts = mysqlTable(
  "kabar_posts",
  {
    id: int("id").autoincrement().primaryKey(),
    slug: varchar("slug", { length: 191 }).notNull(),
    title: varchar("title", { length: 255 }).notNull(),
    category: mysqlEnum("category", [
      "Pengumuman",
      "Berita",
      "Prestasi",
      "Agenda",
    ]).notNull(),
    dateLabel: varchar("date_label", { length: 100 }).notNull(),
    excerpt: text("excerpt").notNull(),
    contentJson: json("content_json").$type<string[]>().notNull(),
    imageJson: json("image_json").$type<(KabarImage & { r2Key?: string }) | null>(),
    actionLinkJson: json("action_link_json").$type<KabarActionLinkJson | null>(),
    status: mysqlEnum("status", ["draft", "published"])
      .notNull()
      .default("published"),
    isPinned: boolean("is_pinned").notNull().default(false),
    publishedAt: timestamp("published_at"),
    authorId: varchar("author_id", { length: 36 }).references(() => users.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
  },
  (table) => [
    uniqueIndex("kabar_posts_slug_idx").on(table.slug),
    index("kabar_posts_status_cat_idx").on(table.status, table.category),
  ],
);

export const galleryItems = mysqlTable(
  "gallery_items",
  {
    id: varchar("id", { length: 80 }).primaryKey(),
    title: varchar("title", { length: 160 }).notNull(),
    category: varchar("category", { length: 80 }).notNull(),
    filterGroup: mysqlEnum("filter_group", [
      "Lingkungan & Fasilitas",
      "Kegiatan Belajar",
      "Kepesantrenan",
    ]).notNull(),
    aspectClass: varchar("aspect_class", { length: 40 }).notNull(),
    r2Key: varchar("r2_key", { length: 255 }),
    imageSrc: varchar("image_src", { length: 255 }).notNull(),
    width: int("width").notNull(),
    height: int("height").notNull(),
    alt: varchar("alt", { length: 255 }).notNull(),
    isCutout: boolean("is_cutout").notNull().default(false),
    sortOrder: int("sort_order").notNull().default(0),
    isVisible: boolean("is_visible").notNull().default(true),
    updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
  },
  (table) => [index("gallery_items_order_idx").on(table.sortOrder)],
);

// ==========================================
// 7. Kepesantrenan, Program, FAQ & Data Tahap Lanjut
// ==========================================

export const scheduleActivities = mysqlTable("schedule_activities", {
  id: int("id").autoincrement().primaryKey(),
  kind: mysqlEnum("kind", ["daily", "weekly", "annual"]).notNull(),
  timeLabel: varchar("time_label", { length: 40 }),
  activity: text("activity").notNull(),
  isHighlight: boolean("is_highlight").notNull().default(false),
  sortOrder: int("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

export const programs = mysqlTable("programs", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 120 }).notNull(),
  category: varchar("category", { length: 80 }).notNull(),
  description: text("description").notNull(),
  imageJson: json("image_json").$type<(ProgramImage & { r2Key?: string }) | null>(),
  sortOrder: int("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

export const faqItems = mysqlTable("faq_items", {
  id: int("id").autoincrement().primaryKey(),
  question: varchar("question", { length: 255 }).notNull(),
  answer: text("answer").notNull(),
  scope: mysqlEnum("scope", ["umum", "psb"]).notNull().default("umum"),
  sortOrder: int("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

export const leadershipProfiles = mysqlTable("leadership_profiles", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  role: varchar("role", { length: 120 }).notNull(),
  unitSlug: varchar("unit_slug", { length: 32 }).$type<UnitSlug | null>(),
  bio: text("bio"),
  photoJson: json("photo_json").$type<MediaJson | null>(),
  sortOrder: int("sort_order").notNull().default(0),
  isVisible: boolean("is_visible").notNull().default(false),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

export const testimonials = mysqlTable("testimonials", {
  id: int("id").autoincrement().primaryKey(),
  authorName: varchar("author_name", { length: 120 }).notNull(),
  relationLabel: varchar("relation_label", { length: 120 }).notNull(),
  city: varchar("city", { length: 80 }),
  quote: text("quote").notNull(),
  verified: boolean("verified").notNull().default(false),
  isVisible: boolean("is_visible").notNull().default(false),
  sortOrder: int("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});
