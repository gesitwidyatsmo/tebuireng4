export interface DailyActivity {
  time: string;
  activity: string;
  /** True untuk 8 titik ringkas di timeline Beranda. */
  isHighlight?: boolean;
}

export interface ProgramImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  isCutout?: boolean;
}

export interface ProgramItem {
  title: string;
  description: string;
  category: string;
  image?: ProgramImage;
}

export const DAILY_SCHEDULE: DailyActivity[] = [
  {
    time: "04.00–04.45",
    activity: "Bangun, sholat tahajud, dan persiapan subuh",
    isHighlight: true,
  },
  { time: "04.45–05.20", activity: "Sholat subuh berjamaah" },
  {
    time: "05.20–06.10",
    activity: "Fasholatan Al-Qur'an & hafalan surat pendek",
    isHighlight: true,
  },
  { time: "06.10–07.00", activity: "Piket harian & persiapan sekolah" },
  { time: "07.00–07.15", activity: "Sholat dhuha berjamaah" },
  {
    time: "07.15–12.15",
    activity: "KBM sekolah formal (SMPIT, SMAIT) / kegiatan Salaf",
    isHighlight: true,
  },
  { time: "12.15–12.45", activity: "Sholat dhuhur berjamaah" },
  { time: "12.45–14.30", activity: "Makan siang & istirahat" },
  {
    time: "14.30–15.30",
    activity: "Ekstrakurikuler",
    isHighlight: true,
  },
  { time: "15.30–16.00", activity: "Sholat ashar berjamaah" },
  {
    time: "16.00–18.15",
    activity: "KBM Madrasah Diniyah",
    isHighlight: true,
  },
  { time: "18.15–18.45", activity: "Sholat maghrib berjamaah" },
  {
    time: "18.45–19.30",
    activity: "Sorogan Al-Qur'an",
    isHighlight: true,
  },
  { time: "19.30–19.50", activity: "Sholat isya berjamaah" },
  { time: "19.50–20.10", activity: "Makan malam" },
  {
    time: "20.10–21.00",
    activity: "Kegiatan malam (bandongan, syawir, ubudiyah)",
    isHighlight: true,
  },
  {
    time: "21.00–22.00",
    activity: "Jam belajar (mutholaah)",
    isHighlight: true,
  },
  { time: "22.00–04.00", activity: "Istirahat malam" },
];

export const WEEKLY_ACTIVITIES: string[] = [
  "Selasa malam: pembinaan kamar",
  "Jumat malam: Ta'dib (pembinaan akhlak)",
  "Jumat malam ba'da isya: sholawatan",
  "Jumat ba'da subuh: ziarah makam masyayikh",
  "Jumat pagi: Ro'an (kerja bakti bersama)",
  "Malam Ahad pertama tiap bulan: Istighosah & Sholawat kubro",
];

export const ANNUAL_ACTIVITIES: string[] = [
  "Silaturahmi ke Pondok Pesantren Tebuireng Pusat (Jombang)",
  "Peringatan Hari Besar Islam (PHBI)",
  "Peringatan Hari Santri",
  "Wisuda Akhirussanah",
  "Wisuda Al-Qur'an",
];

export const PROGRAMS: ProgramItem[] = [
  {
    title: "Madrasah Diniyah",
    category: "Wajib Semua Jenjang",
    description:
      "Pembelajaran ilmu keislaman terstruktur tiap sore (16.00–18.15 WIB): Syari'ah, Aqidah, Akhlak, Bahasa Arab, serta Nahwu-Shorof.",
    image: {
      src: "/images/santri-putri.webp",
      width: 1200,
      height: 652,
      alt: "Santri putri mengikuti pembelajaran Al-Qur'an dan kitab di Tebuireng 4 Al-Ishlah",
    },
  },
  {
    title: "Sorogan Al-Qur'an",
    category: "Pembinaan Bacaan",
    description:
      "Setoran bacaan Al-Qur'an secara langsung di hadapan ustadz/ustadzah setiap ba'da Maghrib (18.45–19.30 WIB) serta fasholatan pagi.",
  },
  {
    title: "Bandongan & Syawir",
    category: "Kajian Kitab",
    description:
      "Pengajian kitab secara kolektif (bandongan), diskusi ilmiah santri (syawir), dan praktik ubudiyah setiap malam pukul 20.10–21.00 WIB.",
    image: {
      src: "/images/hero-santri.webp",
      width: 960,
      height: 858,
      alt: "Santri berdiskusi mempelajari kitab kuning di Tebuireng 4 Al-Ishlah",
      isCutout: true,
    },
  },
  {
    title: "Ekstrakurikuler",
    category: "Pengembangan Minat",
    description:
      "Kegiatan pengembangan bakat dan olahraga terjadwal setiap sore pukul 14.30–15.30 WIB di lingkungan pondok.",
    image: {
      src: "/images/gedung-kelas.webp",
      width: 1200,
      height: 588,
      alt: "Lapangan olahraga dan gedung ruang kelas Pondok Pesantren Tebuireng 4 Al-Ishlah",
    },
  },
  {
    title: "Wisuda Al-Qur'an & Akhirussanah",
    category: "Agenda Tahunan",
    description:
      "Apresiasi capaian belajar santri setiap akhir tahun ajaran bersama wali santri dan tradisi silaturahmi ke Tebuireng Pusat Jombang.",
  },
];

export type TraditionIconName =
  | "book-open"
  | "moon-star"
  | "clock"
  | "heart-handshake";

export interface TraditionItem {
  iconName: TraditionIconName;
  title: string;
  description: string;
}

export const TRADISI_ITEMS: TraditionItem[] = [
  {
    iconName: "book-open",
    title: "Sorogan Al-Qur'an & Fasholatan",
    description:
      "Pembinaan bacaan Al-Qur'an dan hafalan surat pendek pagi hari (05.20–06.10 WIB), dilanjutkan setoran langsung ba'da Maghrib (18.45–19.30 WIB).",
  },
  {
    iconName: "moon-star",
    title: "Bandongan, Syawir & Ubudiyah",
    description:
      "Kajian kitab kuning secara kolektif, diskusi ilmiah santri (syawir), dan pembiasaan praktik ibadah setiap malam pukul 20.10–21.00 WIB.",
  },
  {
    iconName: "clock",
    title: "Pembiasaan Ibadah Berjamaah",
    description:
      "Ritme harian dimulai pukul 04.00 WIB dengan sholat tahajud, sholat fardhu lima waktu berjamaah, hingga sholat dhuha bersama sebelum kelas formal.",
  },
  {
    iconName: "heart-handshake",
    title: "Ta'dib, Ro'an & Ziarah Masyayikh",
    description:
      "Pembinaan kamar dan akhlak tiap pekan, kerja bakti (ro'an) Jumat pagi, istighosah bulanan, serta tradisi silaturahmi tahunan ke Tebuireng Pusat.",
  },
];
