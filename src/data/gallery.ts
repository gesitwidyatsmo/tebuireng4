export interface GalleryImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  isCutout?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  /** Rasio tinggi foto bervariasi agar susunan masonry ala Pinterest tampil dinamis. */
  aspectClass: string;
  image: GalleryImage;
}

/**
 * Batas maksimal foto galeri di Beranda (8 foto untuk mozaik Pinterest 2–4 kolom).
 */
export const MAX_HOME_GALLERY_ITEMS = 8;

/**
 * Daftar foto untuk galeri masonry ala Pinterest di Beranda.
 * TODO(foto): ganti gambar berulang pada item ke-4 s.d. ke-8 dengan foto asli hasil sesi foto Fase 1b.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gedung-kelas",
    title: "Gedung Ruang Kelas & Lapangan",
    category: "Sarana Belajar",
    aspectClass: "aspect-[4/3]",
    image: {
      src: "/images/gedung-kelas.webp",
      width: 1200,
      height: 588,
      alt: "Gedung ruang kelas tiga lantai dan lapangan olahraga Pondok Pesantren Tebuireng 4 Al-Ishlah",
    },
  },
  {
    id: "kajian-kitab",
    title: "Kajian Kitab Kuning Santri",
    category: "Kepesantrenan",
    aspectClass: "aspect-[4/5]",
    image: {
      src: "/images/hero-santri.webp",
      width: 960,
      height: 858,
      alt: "Santri Pondok Pesantren Tebuireng 4 Al-Ishlah berdiskusi mempelajari kitab kuning",
      isCutout: true,
    },
  },
  {
    id: "ngaji-putri",
    title: "Pembelajaran Al-Qur'an & Kitab",
    category: "Madrasah Diniyah",
    aspectClass: "aspect-square",
    image: {
      src: "/images/santri-putri.webp",
      width: 1200,
      height: 652,
      alt: "Santri putri Pondok Pesantren Tebuireng 4 Al-Ishlah membaca Al-Qur'an dan kitab",
    },
  },
  {
    id: "kbm-formal",
    title: "Kelas Formal SMPIT & SMAIT",
    category: "Sekolah Formal",
    aspectClass: "aspect-[5/4]",
    // TODO(foto): ganti dengan foto ruang kelas belajar SMPIT/SMAIT setelah sesi foto Fase 1b.
    image: {
      src: "/images/gedung-kelas.webp",
      width: 1200,
      height: 588,
      alt: "Gedung ruang kelas tiga lantai Pondok Pesantren Tebuireng 4 Al-Ishlah",
    },
  },
  {
    id: "sorogan-quran",
    title: "Sorogan & Pembinaan Ibadah",
    category: "Ibadah Harian",
    aspectClass: "aspect-[3/4]",
    // TODO(foto): ganti dengan foto sorogan / masjid pondok setelah sesi foto Fase 1b.
    image: {
      src: "/images/hero-santri.webp",
      width: 960,
      height: 858,
      alt: "Santri Pondok Pesantren Tebuireng 4 Al-Ishlah mempelajari kitab dan Al-Qur'an",
      isCutout: true,
    },
  },
  {
    id: "madrasah-diniyah",
    title: "Kegiatan Madrasah Diniyah",
    category: "Diniyah Sore",
    aspectClass: "aspect-[16/10]",
    // TODO(foto): ganti dengan foto kegiatan Madrasah Diniyah setelah sesi foto Fase 1b.
    image: {
      src: "/images/santri-putri.webp",
      width: 1200,
      height: 652,
      alt: "Santri putri Pondok Pesantren Tebuireng 4 Al-Ishlah mengikuti kegiatan Madrasah Diniyah",
    },
  },
  {
    id: "lingkungan-asrama",
    title: "Lingkungan Pondok & Olahraga",
    category: "Kehidupan Asrama",
    aspectClass: "aspect-[16/10]",
    // TODO(foto): ganti dengan foto asrama & lapangan olahraga setelah sesi foto Fase 1b.
    image: {
      src: "/images/gedung-kelas.webp",
      width: 1200,
      height: 588,
      alt: "Area halaman dan gedung kelas Pondok Pesantren Tebuireng 4 Al-Ishlah",
    },
  },
  {
    id: "pembinaan-kitab",
    title: "Bandongan & Syawir Malam",
    category: "Pembinaan Santri",
    aspectClass: "aspect-[4/5]",
    // TODO(foto): ganti dengan foto wisuda Al-Qur'an / kegiatan malam setelah sesi foto Fase 1b.
    image: {
      src: "/images/hero-santri.webp",
      width: 960,
      height: 858,
      alt: "Santri Pondok Pesantren Tebuireng 4 Al-Ishlah mengikuti kajian kitab malam",
      isCutout: true,
    },
  },
];
