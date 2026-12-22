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
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Pondok+Pesantren+Tebuireng+4+Al-Ishlah+Kuala+Gading+Indragiri+Hulu&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },
  copyrightYear: 2027,
} as const;

/**
 * Menu navigasi aktif: mencakup rute profil, jenjang, kepesantrenan, kabar, PSB, & kontak.
 */
export const NAV_ITEMS: NavItem[] = [
  {
    label: "Profil",
    children: [
      { label: "Tentang & Sejarah", href: "/profil" },
      { label: "Legalitas Lembaga", href: "/profil/legalitas" },
    ],
  },
  {
    label: "Jenjang",
    children: [
      { label: "SMPIT", href: "/jenjang/smpit" },
      { label: "SMAIT", href: "/jenjang/smait" },
      { label: "Salaf", href: "/jenjang/salaf" },
    ],
  },
  { label: "Kepesantrenan", href: "/kepesantrenan" },
  { label: "Galeri", href: "/galeri" },
  { label: "Kabar", href: "/kabar" },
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

export type HeroDisplayMode = "psb" | "profil";

export interface HeroDisplaySettings {
  mode: HeroDisplayMode;
  showPsbBadge: boolean;
  eyebrowText: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export const HERO_PRESETS: Record<HeroDisplayMode, HeroDisplaySettings> = {
  psb: {
    mode: "psb",
    showPsbBadge: true,
    eyebrowText: "PSB Tahun Ajaran 2027/2028",
    primaryCta: { label: "Daftar PSB 2027", href: "/psb" },
    secondaryCta: { label: "Kenali Profil Pondok", href: "/profil" },
  },
  profil: {
    mode: "profil",
    showPsbBadge: false,
    eyebrowText: "Pondok Pesantren · Indragiri Hulu, Riau",
    primaryCta: { label: "Kenali Profil Pondok", href: "/profil" },
    secondaryCta: { label: "Program Pendidikan", href: "/#jenjang" },
  },
};

/**
 * Pengaturan tampilan Hero aktif.
 * Saat ini menggunakan mode 'psb' (eyebrow PSB tetap dipertahankan);
 * disiapkan untuk dapat diubah melalui Role Admin di tahap selanjutnya.
 */
export const ACTIVE_HERO_SETTINGS: HeroDisplaySettings = HERO_PRESETS.psb;

export const HERO_COPY = {
  eyebrow: ACTIVE_HERO_SETTINGS.eyebrowText,
  headline: "Cabang ke-4 Pesantren Tebuireng di Bumi Lancang Kuning.",
  subheadline:
    "SMPIT, SMAIT, dan Salaf dengan Madrasah Diniyah, sorogan, dan pembiasaan ibadah harian — dalam asuhan tradisi Tebuireng Jombang.",
  primaryCtaLabel: ACTIVE_HERO_SETTINGS.primaryCta.label,
  secondaryCtaLabel: ACTIVE_HERO_SETTINGS.secondaryCta.label,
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
  eyebrow: "Pondok Pesantren Tebuireng 4 Al-Ishlah",
  headline: "Kenali Lebih Dekat Lingkungan Belajar & Pengasuhan Santri.",
  description:
    "Kunjungi pondok pada jam layanan, pelajari pilihan jenjang serta informasi PSB 2027/2028, atau konsultasikan langsung bersama pengurus via WhatsApp.",
  primaryCtaLabel: "Info PSB 2027",
  secondaryCtaLabel: "Tanya Panitia via WhatsApp",
} as const;

export const VISI_MISI = {
  visi: "Mencetak insan religius yang cerdas, berakhlak mulia, berbudaya, mandiri, dan kompetitif.",
  misi: [
    "Mendidik santri agar memiliki kemantapan akidah dan syari'ah Islam, kedalaman spiritual, keluasan ilmu dan keterampilan, serta keluhuran budi pekerti.",
    "Mengembangkan ilmu pengetahuan dan teknologi, serta kesenian yang bernafaskan Islami.",
    "Memberikan pelayanan terbaik dan keteladanan atas dasar nilai-nilai Islam yang inklusif dan humanis.",
    "Mengembangkan manajemen pesantren terpadu di level nasional maupun internasional.",
    "Mengembangkan kemitraan dengan institusi lain baik regional maupun internasional.",
  ],
  tujuan: [
    "Mencerdaskan kehidupan bermasyarakat melalui pembinaan dan pendidikan keterpaduan.",
    "Mendidik dan membina masyarakat untuk menjadi manusia yang beriman–taqwa dan berbudi pekerti luhur dengan berbekal keterampilan serta penguasaan IPTEK, sehingga mampu mengemban amanat dalam membangun kepribadian diri, masyarakat, bangsa, dan negara berlandaskan nilai-nilai Ahlussunnah wal Jamaah.",
  ],
} as const;

export const FOUNDING_HISTORY = {
  lead: "Pondok Pesantren Tebuireng 4 Al-Ishlah lahir pada 2014 melalui kerja sama Yayasan Hasyim Asy'ari (Pesantren Tebuireng Jombang) dan Yayasan Al-Ishlah Kuala Gading, berangkat dari cita-cita masyarakat Desa Kuala Gading yang disambut langsung oleh Pesantren Tebuireng Pusat.",
  milestones: [
    {
      date: "Awal 2014",
      title: "Gagasan Pemuka Agama & Lahan Desa 2 Hektar",
      description:
        "Berawal dari cita-cita pemuka agama Desa Kuala Gading, H. Sobirin, yang disampaikan oleh guru ngaji Ust. Arwani kepada Ust. Subhan dan Pengasuh Tebuireng 3 KH. Mas'ud Hasan Bisri. Pemerintah Desa Kuala Gading menyetujui dan menghibahkan lahan desa seluas 2 hektar.",
    },
    {
      date: "6 Mei 2014",
      title: "Survei Lokasi oleh Gus Sholah & Tebuireng Pusat",
      description:
        "Setelah survei awal Rektor Ma'had Aly Hasyim Asy'ari H. Nur Hannan, Lc. dan pengurus Yayasan Hasyim Asy'ari Gus Toha, Pengasuh Pesantren Tebuireng ke-7 KH. Salahuddin Wahid (Gus Sholah) meninjau langsung lokasi dan disambut Bupati Indragiri Hulu H. Yopi Arianto, SE beserta jajaran.",
    },
    {
      date: "Pertengahan 2014",
      title: "Gotong Royong Warga Kuala Gading & Pemkab Inhu",
      description:
        "Kepala Desa Kuala Gading Bpk. Wahyu Diantoro menginisiasi gerakan bersama warga menyisihkan biaya setara satu bungkus rokok (Rp 13.000/KK) satu hari setiap bulan hingga terhimpun Rp 300.000.000, didukung bantuan Pemerintah Kabupaten Indragiri Hulu untuk pembangunan pondok.",
    },
    {
      date: "22–24 Juni 2014",
      title: "Santri Angkatan Pertama Mulai Mukim",
      description:
        "Angkatan perdana dibuka dengan 45 santri mukim (25 putra dan 20 putri) yang dibimbing Ust. Subhan mulai 22 Juni 2014, disusul kedatangan tenaga pengajar dari Pesantren Tebuireng Pusat Jombang pada 24 Juni 2014.",
    },
    {
      date: "20 Agustus 2014",
      title: "Peresmian Resmi Cabang ke-4 Pesantren Tebuireng",
      description:
        "Pondok Pesantren Tebuireng 4 Al-Ishlah diresmikan secara langsung oleh Ir. KH. Salahuddin Wahid (Gus Sholah) dan dihadiri Bupati Indragiri Hulu, menjadi tonggak berdirinya cabang ke-4 Pesantren Tebuireng.",
    },
  ],
} as const;

export interface HistoryStat {
  value: number;
  suffix?: string;
  label: string;
}

export const HISTORY_STATS: {
  establishedYear: HistoryStat;
  initialLandArea: HistoryStat;
  pioneerStudents: HistoryStat;
} = {
  establishedYear: { value: 2014, label: "Diresmikan Gus Sholah" },
  initialLandArea: { value: 2, suffix: " Ha", label: "Luas lahan awal pondok" },
  pioneerStudents: { value: 45, label: "Santri perdana 2014" },
};

export interface MediaAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Key objek Cloudflare R2 (opsional agar data lama tanpa r2Key tetap kompatibel). */
  r2Key?: string;
}

export const SITE_MEDIA: {
  heroCutout: MediaAsset;
  profileSummary: MediaAsset;
  profileHero: MediaAsset;
  kepesantrenanHero: MediaAsset;
} = {
  heroCutout: {
    src: "/images/hero-santri.webp",
    width: 960,
    height: 858,
    alt: "Santri Pondok Pesantren Tebuireng 4 Al-Ishlah mengaji bersama",
  },
  profileSummary: {
    src: "/images/gedung-kelas.webp",
    width: 1200,
    height: 588,
    alt: "Gedung ruang kelas tiga lantai dan lapangan olahraga Pondok Pesantren Tebuireng 4 Al-Ishlah",
  },
  profileHero: {
    src: "/images/gedung-kelas.webp",
    width: 1200,
    height: 588,
    alt: "Gedung ruang kelas tiga lantai dan lapangan olahraga Pondok Pesantren Tebuireng 4 Al-Ishlah",
  },
  kepesantrenanHero: {
    src: "/images/santri-putri.webp",
    width: 1200,
    height: 652,
    alt: "Santri putri Pondok Pesantren Tebuireng 4 Al-Ishlah membaca Al-Qur'an dan kitab",
  },
};
