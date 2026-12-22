import {
  ACADEMIC_YEAR,
  GELOMBANG_LIST,
  OFFLINE_REGISTRATION,
  PAYMENT_INFO,
} from "./ppdb";
import { ANNUAL_ACTIVITIES, WEEKLY_ACTIVITIES } from "./schedule";
import { FOUNDING_HISTORY, SITE } from "./site";

export type KabarCategory = "Pengumuman" | "Berita" | "Prestasi" | "Agenda";

export interface KabarImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  r2Key?: string;
}

export interface KabarItem {
  slug: string;
  title: string;
  category: KabarCategory;
  dateLabel: string;
  excerpt: string;
  content: string[];
  image?: KabarImage;
  actionLink?: {
    label: string;
    href: string;
  };
}

export const KABAR_CATEGORIES: readonly ("Semua" | KabarCategory)[] = [
  "Semua",
  "Pengumuman",
  "Berita",
  "Prestasi",
  "Agenda",
];

const gel1 = GELOMBANG_LIST[0];
const gel2 = GELOMBANG_LIST[1];

/**
 * Daftar kabar & pengumuman resmi Pondok Pesantren Tebuireng 4 Al-Ishlah.
 *
 * TODO(data): Tambahkan berita kegiatan terbaru, daftar prestasi santri/alumni,
 * dan dokumentasi foto setelah data terkonfirmasi diterima dari pengurus pondok.
 */
export const KABAR_ITEMS: KabarItem[] = [
  {
    slug: "informasi-resmi-psb-2027-2028",
    title: `Informasi Resmi Penerimaan Santri Baru (PSB) ${ACADEMIC_YEAR}`,
    category: "Pengumuman",
    dateLabel: "Informasi Resmi PSB",
    excerpt:
      "Jadwal pendaftaran Gelombang I (4–30 Januari 2027) dan Gelombang II (3 April–22 Mei 2027) untuk jenjang SMPIT, SMAIT, dan Salaf telah ditetapkan.",
    image: {
      src: "/images/gedung-kelas.webp",
      width: 1200,
      height: 588,
      alt: "Gedung ruang kelas tiga lantai Pondok Pesantren Tebuireng 4 Al-Ishlah",
    },
    content: [
      `Pondok Pesantren Tebuireng 4 Al-Ishlah membuka Penerimaan Santri Baru (PSB) Tahun Ajaran ${ACADEMIC_YEAR} dalam dua gelombang untuk jenjang SMPIT, SMAIT, dan program Salaf.`,
      `${gel1.nama} dibuka mulai 4 hingga 30 Januari 2027, dengan pelaksanaan tes masuk pada 31 Januari 2027, pengumuman kelulusan 1 Februari 2027, serta daftar ulang pada 31 Januari–15 Februari 2027.`,
      `${gel2.nama} dibuka mulai 3 April hingga 22 Mei 2027, dengan tes masuk pada 23 Mei 2027, pengumuman 24 Mei 2027, serta daftar ulang pada 23–31 Mei 2027.`,
      `Pendaftaran online dapat diakses melalui portal resmi psbtebuireng4.com, sedangkan layanan pendaftaran offline dilayani setiap hari ${OFFLINE_REGISTRATION.days} pukul ${OFFLINE_REGISTRATION.hours} di ${OFFLINE_REGISTRATION.location}. Biaya pendaftaran sebesar Rp 180.000 ditransfer melalui ${PAYMENT_INFO.bank} nomor rekening ${PAYMENT_INFO.accountNumber} a.n. ${PAYMENT_INFO.accountHolder} dan dikonfirmasi ke ${PAYMENT_INFO.confirmationPhone} (${PAYMENT_INFO.confirmationName}).`,
    ],
    actionLink: {
      label: "Buka Halaman Biaya & PSB Lengkap",
      href: "/psb",
    },
  },
  {
    slug: "napak-tilas-berdirinya-tebuireng-4-al-ishlah",
    title:
      "Napak Tilas Berdirinya Tebuireng 4 Al-Ishlah: Dari Hibah Lahan Desa hingga Peresmian Gus Sholah",
    category: "Berita",
    dateLabel: "Arsip Sejarah · 2014",
    excerpt:
      "Mengenang perjalanan berdirinya cabang ke-4 Pesantren Tebuireng di Desa Kuala Gading pada 2014 atas kerja sama warga dan Pesantren Tebuireng Pusat Jombang.",
    image: {
      src: "/images/santri-putri.webp",
      width: 1200,
      height: 652,
      alt: "Santri Tebuireng 4 Al-Ishlah mengikuti kegiatan mengaji bersama",
    },
    content: [
      FOUNDING_HISTORY.lead,
      ...FOUNDING_HISTORY.milestones.map(
        (milestone) =>
          `${milestone.date} — ${milestone.title}: ${milestone.description}`,
      ),
      `Hingga kini, ${SITE.name} mengemban amanah pendidikan dengan izin operasional ${SITE.kemenagPermit} (NSPP ${SITE.nspp}) di bawah naungan ${SITE.yayasan}.`,
    ],
    actionLink: {
      label: "Lihat Profil & Visi-Misi Pondok",
      href: "/profil",
    },
  },
  {
    slug: "agenda-pembinaan-dan-tradisi-tahunan-santri",
    title:
      "Agenda Pembinaan Mingguan dan Tradisi Tahunan Santri Tebuireng 4 Al-Ishlah",
    category: "Agenda",
    dateLabel: "Agenda Kepesantrenan",
    excerpt:
      "Rangkaian pembinaan akhlak mingguan hingga agenda tahunan seperti Wisuda Al-Qur'an, Hari Santri, dan Silaturahmi ke Tebuireng Pusat Jombang.",
    content: [
      "Selain pembelajaran kelas formal dan Madrasah Diniyah setiap hari, santri dibimbing melalui kegiatan kebersamaan mingguan dan bulanan yang menjaga ruh pesantren.",
      `Agenda mingguan dan bulanan santri meliputi: ${WEEKLY_ACTIVITIES.join("; ")}.`,
      `Adapun agenda tahunan yang menjadi bagian tradisi lembaga meliputi: ${ANNUAL_ACTIVITIES.join("; ")}.`,
    ],
    actionLink: {
      label: "Lihat Jadwal & Kehidupan Kepesantrenan",
      href: "/kepesantrenan",
    },
  },
];

export function getKabarBySlug(slug: string): KabarItem | undefined {
  return KABAR_ITEMS.find((item) => item.slug === slug);
}
