export type UnitSlug = "smpit" | "smait" | "salaf";

export interface VerifiableField {
  value: string;
  verified: boolean;
  note?: string;
}

export interface UnitLogo {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface UnitImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  isCutout?: boolean;
}

export interface EducationUnit {
  slug: UnitSlug;
  name: string;
  shortName: string;
  levelLabel: string;
  targetAudience: string;
  tagline: string;
  summary: string;
  logo: UnitLogo;
  heroImage: UnitImage;
  focus: string[];
  curriculum: {
    formal: string;
    diniyah: string;
  };
  legalitas: {
    sk: string | null;
    dpmptsp?: string | null;
    npsn: VerifiableField | null;
    accreditation: VerifiableField | null;
    foundedYear?: number;
  };
  specialNote?: string;
}

export const UNITS: EducationUnit[] = [
  {
    slug: "smpit",
    name: "SMPIT Tebuireng 4 Al-Ishlah",
    shortName: "SMPIT",
    levelLabel: "Setara SLTP (Kemendikbud)",
    targetAudience: "Lulusan SD / MI sederajat",
    tagline:
      "Pendidikan menengah pertama terpadu dengan Madrasah Diniyah dan pembinaan ibadah harian.",
    summary:
      "Memadukan kurikulum sekolah menengah pertama di bawah Kemendikbud dengan pendidikan Madrasah Diniyah serta pembiasaan hidup berasrama.",
    logo: {
      src: "/brand/smpit.webp",
      width: 180,
      height: 219,
      alt: "Logo SMPIT Tebuireng 4 Al-Ishlah",
    },
    heroImage: {
      src: "/images/santri-putri.webp",
      width: 1200,
      height: 652,
      alt: "Santri putri SMPIT Tebuireng 4 Al-Ishlah membaca Al-Qur'an dan kitab",
    },
    focus: [
      "Kurikulum formal setara SLTP di bawah Kemendikbud",
      "Madrasah Diniyah wajib: Syari'ah, Aqidah, Akhlak, Bahasa Arab, Nahwu-Shorof",
      "Sorogan Al-Qur'an, fasholatan, dan pembiasaan sholat berjamaah",
    ],
    curriculum: {
      formal:
        "KBM sekolah formal dilaksanakan pukul 07.15–12.15 WIB mengikuti kurikulum nasional setara SLTP.",
      diniyah:
        "KBM Madrasah Diniyah pukul 16.00–18.15 WIB mencakup Syari'ah, Aqidah, Akhlak, serta ilmu alat (Bahasa Arab & Nahwu-Shorof), ditambah buku khot.",
    },
    legalitas: {
      sk: "SK No. 421.3/Disdik Dikmen/2016.1556 (13 Sep 2016)",
      npsn: {
        value: "69951165",
        verified: false,
        note: "Nomor NPSN sedang dalam verifikasi ulang",
      },
      accreditation: {
        value: "Terakreditasi B",
        verified: false,
        note: "Tanggal SK akreditasi sedang dalam verifikasi ulang",
      },
    },
  },
  {
    slug: "smait",
    name: "SMAIT Tebuireng 4 Al-Ishlah",
    shortName: "SMAIT",
    levelLabel: "Setara SLTA (Dirintis 2017)",
    targetAudience: "Lulusan SMP / MTs sederajat",
    tagline:
      "Pendidikan menengah atas berbasis pesantren dengan sanad keilmuan Tebuireng.",
    summary:
      "Menyiapkan santri tingkat atas dengan bekal akademik formal, pendalaman ilmu keislaman di Madrasah Diniyah, dan kematangan akhlak.",
    logo: {
      src: "/brand/smait.webp",
      width: 180,
      height: 238,
      alt: "Logo SMAIT Tebuireng 4 Al-Ishlah",
    },
    heroImage: {
      src: "/images/gedung-kelas.webp",
      width: 1200,
      height: 588,
      alt: "Gedung ruang kelas tiga lantai Pondok Pesantren Tebuireng 4 Al-Ishlah",
    },
    focus: [
      "Kurikulum formal setara SLTA dengan izin resmi Disdik & DPMPTSP Riau",
      "Madrasah Diniyah wajib dan kajian malam (bandongan, syawir, ubudiyah)",
      "Lingkungan berasrama terstruktur untuk kemandirian dan kedisiplinan",
    ],
    curriculum: {
      formal:
        "KBM sekolah formal dilaksanakan pukul 07.15–12.15 WIB mengikuti kurikulum setara SLTA.",
      diniyah:
        "KBM Madrasah Diniyah pukul 16.00–18.15 WIB serta pengajian malam (bandongan, syawir, ubudiyah) pukul 20.10–21.00 WIB.",
    },
    legalitas: {
      sk: "SK No. 800/Disdik/1.3/2020/1636 (5 Feb 2020)",
      dpmptsp:
        "Persetujuan DPMPTSP Riau No. 503/DPMPTSP/Dikmen/03 (6 Feb 2020)",
      npsn: {
        value: "70000247",
        verified: true,
      },
      accreditation: {
        value: "Terakreditasi B (08 Apr 2022)",
        verified: true,
      },
      foundedYear: 2017,
    },
  },
  {
    slug: "salaf",
    name: "Salaf Tebuireng 4 Al-Ishlah",
    shortName: "Salaf",
    levelLabel: "Mondok Tanpa Sekolah Formal",
    targetAudience: "Calon santri fokus ilmu agama & kitab kuning",
    tagline:
      "Fokus pendalaman ilmu keagamaan dan kitab kuning meneladani tradisi KH. Hasyim Asy'ari.",
    summary:
      "Program khusus bagi santri yang ingin mondok tanpa mengikuti sekolah formal, berfokus penuh pada tafaqquh fiddin, pengajian kitab kuning, dan Madrasah Diniyah.",
    logo: {
      src: "/brand/tebuireng4.webp",
      width: 180,
      height: 243,
      alt: "Logo Pondok Pesantren Tebuireng 4 Al-Ishlah",
    },
    heroImage: {
      src: "/images/hero-santri.webp",
      width: 960,
      height: 858,
      alt: "Santri Tebuireng 4 Al-Ishlah mempelajari kitab kuning",
      isCutout: true,
    },
    focus: [
      "Mondok penuh tanpa sekolah formal untuk mendalami ilmu keagamaan",
      "Kajian kitab kuning dan metode sorogan–bandongan khas Tebuireng",
      "Mengikuti kegiatan Madrasah Diniyah dan pembiasaan ibadah harian",
    ],
    curriculum: {
      formal:
        "Tidak mengikuti sekolah formal SMP/SMA; waktu pagi diisi kegiatan kepesantrenan dan pendalaman kitab.",
      diniyah:
        "Mengikuti Madrasah Diniyah (Syari'ah, Aqidah, Akhlak, Bahasa Arab, Nahwu-Shorof) serta sorogan dan bandongan kitab kuning.",
    },
    legalitas: {
      sk: null,
      npsn: null,
      accreditation: null,
    },
    specialNote:
      "Program Salaf diperuntukkan bagi santri yang ingin mondok tanpa sekolah formal, dengan fokus utama kitab kuning & tafaqquh fiddin.",
  },
];

export const MADRASAH_DINIYAH = {
  name: "Madrasah Diniyah",
  summary:
    "Program wajib bagi seluruh santri SMPIT, SMAIT, dan Salaf (bukan pilihan pendaftaran terpisah).",
  subjects: ["Syari'ah", "Aqidah", "Akhlak", "Bahasa Arab", "Nahwu-Shorof"],
} as const;

export function getUnitBySlug(slug: string): EducationUnit | undefined {
  return UNITS.find((unit) => unit.slug === slug);
}
