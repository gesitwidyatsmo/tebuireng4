export interface NavLink {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href?: string;
  children?: NavLink[];
}

export interface SocialLink {
  platform: "Facebook" | "Instagram" | "TikTok" | "YouTube";
  handle: string;
  url: string;
  /** Akun media sosial masih perlu konfirmasi apakah akun resmi pondok atau panitia PSB. */
  verified: boolean;
}

export const SITE = {
  name: "Pondok Pesantren Tebuireng 4 Al-Ishlah",
  shortName: "Tebuireng 4 Al-Ishlah",
  tagline: "Bagian dari jaringan Pondok Pesantren Tebuireng Jombang.",
  description:
    "Pondok Pesantren Tebuireng 4 Al-Ishlah di Kuala Gading, Indragiri Hulu, Riau. Unit SMPIT, SMAIT, dan Salaf dengan Madrasah Diniyah.",
  url: "https://tebuireng4.com",
  establishedDate: "2014-08-20",
  inauguratedBy: "Ir. KH. Salahuddin Wahid (Gus Sholah)",
  kemenagPermit: "Keputusan Kementerian Agama No. 136/2015",
  kemenagPermitDate: "2015-08-25",
  nspp: "510314020009",
  yayasan: "Yayasan Al-Ishlah Kuala Gading",
  address: {
    street: "Desa Kuala Gading",
    district: "Kec. Batang Cenaku",
    regency: "Kab. Indragiri Hulu",
    province: "Riau",
    full: "Desa Kuala Gading, Kec. Batang Cenaku, Kab. Indragiri Hulu, Riau",
    psbOffice: "Kantor PSB, Jl. Perintis No. 03, Desa Kuala Gading",
    mapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=Pondok+Pesantren+Tebuireng+4+Al-Ishlah+Kuala+Gading+Indragiri+Hulu",
  },
  copyrightYear: 2027,
} as const;

/**
 * Menu navigasi Fase 1: hanya menampilkan route yang sudah aktif di Fase 1
 * agar tidak ada tautan mati. Menu Kepesantrenan, Legalitas, dan Kabar akan
 * ditambahkan pada Fase 1b.
 */
export const NAV_ITEMS: NavItem[] = [
  { label: "Profil", href: "/profil" },
  {
    label: "Jenjang",
    children: [
      { label: "SMPIT", href: "/jenjang/smpit" },
      { label: "SMAIT", href: "/jenjang/smait" },
      { label: "Salaf", href: "/jenjang/salaf" },
    ],
  },
  { label: "Biaya & PSB", href: "/psb" },
  { label: "Kontak", href: "/kontak" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "Facebook",
    handle: "Tebuirengalishlah",
    url: "https://www.facebook.com/Tebuirengalishlah",
    verified: false,
  },
  {
    platform: "Instagram",
    handle: "@psb_tebuireng4",
    url: "https://www.instagram.com/psb_tebuireng4",
    verified: false,
  },
  {
    platform: "TikTok",
    handle: "@tebuireng.alishlah",
    url: "https://www.tiktok.com/@tebuireng.alishlah",
    verified: false,
  },
  {
    platform: "YouTube",
    handle: "@tebuireng4al-ishlah393",
    url: "https://www.youtube.com/@tebuireng4al-ishlah393",
    verified: false,
  },
];

export const HERO_COPY = {
  eyebrow: "PSB Tahun Ajaran 2027/2028",
  headline: "Cabang ke-4 Pesantren Tebuireng di Bumi Lancang Kuning.",
  subheadline:
    "SMPIT, SMAIT, dan Salaf dengan Madrasah Diniyah, sorogan, dan pembiasaan ibadah harian — dalam asuhan tradisi Tebuireng Jombang.",
  primaryCtaLabel: "Daftar PSB 2027",
  secondaryCtaLabel: "Lihat Biaya Lengkap",
} as const;

export const TRUST_BAR_ITEMS = [
  {
    title: "Diresmikan 2014",
    detail: "Oleh Ir. KH. Salahuddin Wahid (Gus Sholah)",
  },
  {
    title: "Izin Kemenag 2015",
    detail: `NSPP ${SITE.nspp}`,
  },
  {
    title: "SMPIT & SMAIT Terakreditasi",
    detail: "Pendidikan formal terpadu Madrasah Diniyah",
  },
  {
    title: "Sanad Tebuireng Jombang",
    detail: "Silaturahmi tahunan ke Pesantren Tebuireng Pusat",
  },
  {
    title: "Makan 3× Sehari",
    detail: "Asrama, masjid, kelas, lab & perpustakaan",
  },
] as const;

export const WHY_US_ITEMS = [
  {
    title: "Sanad Keilmuan Tebuireng",
    description:
      "Cabang ke-4 Pesantren Tebuireng yang diresmikan langsung oleh Gus Sholah pada 20 Agustus 2014, dengan tradisi silaturahmi tahunan ke Tebuireng Pusat Jombang.",
  },
  {
    title: "Formal & Madrasah Diniyah Terpadu",
    description:
      "Seluruh santri SMPIT, SMAIT, maupun Salaf wajib mengikuti Madrasah Diniyah: Syari'ah, Aqidah, Akhlak, Bahasa Arab, serta Nahwu-Shorof.",
  },
  {
    title: "Pembiasaan Ibadah 24 Jam",
    description:
      "Hari santri dimulai pukul 04.00 dengan sholat tahajud, berjamaah lima waktu, sholat dhuha, sorogan Al-Qur'an, hingga mutholaah malam.",
  },
  {
    title: "Fasilitas Lengkap di Lingkungan Asri",
    description:
      "Tersedia asrama, masjid, ruang kelas, laboratorium, perpustakaan, lapangan olahraga, serta konsumsi makan 3 kali sehari.",
  },
] as const;

export const FACILITIES = [
  "Makan 3× sehari",
  "Asrama santri",
  "Masjid pondok",
  "Ruang kelas formal & diniyah",
  "Laboratorium",
  "Perpustakaan",
  "Lapangan olahraga",
] as const;

export const CLOSING_CTA_COPY = {
  eyebrow: "Penerimaan Santri Baru 2027/2028",
  headline: "Ayo Mondok! Siapkan Langkah Ananda di Tebuireng 4.",
  description:
    "Pelajari rincian biaya dan jadwal gelombang secara terbuka, atau konsultasikan pilihan jenjang bersama panitia melalui WhatsApp.",
  primaryCtaLabel: "Daftar Sekarang",
  secondaryCtaLabel: "Tanya Panitia via WhatsApp",
} as const;
