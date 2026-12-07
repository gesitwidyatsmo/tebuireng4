import type { UnitSlug } from "./units";

export interface FeeItem {
  label: string;
  amount: Partial<Record<UnitSlug, number>>;
  note?: string;
  /** Menandai komponen per unit yang masih menunggu konfirmasi (⚠️). */
  unconfirmedUnits?: UnitSlug[];
}

export const FEE_ITEMS: FeeItem[] = [
  {
    label: "Uang Gedung",
    amount: { smpit: 2_000_000, smait: 2_100_000, salaf: 1_500_000 },
  },
  {
    label: "Seragam",
    amount: { smpit: 1_160_000, smait: 1_330_000, salaf: 430_000 },
    note: "Nominal seragam SMPIT menunggu konfirmasi ulang panitia",
    unconfirmedUnits: ["smpit"],
  },
  {
    label: "Almari & Rak Sepatu",
    amount: { smpit: 450_000, smait: 450_000, salaf: 450_000 },
  },
  {
    label: "Kasur",
    amount: { smpit: 300_000, smait: 300_000, salaf: 300_000 },
  },
  {
    label: "LKS 1 Tahun",
    amount: { smpit: 220_000, smait: 320_000, salaf: 220_000 },
    note: "Nominal LKS untuk unit Salaf menunggu konfirmasi ulang panitia",
    unconfirmedUnits: ["salaf"],
  },
  {
    label: "Kitab Diniyah (1 tahun)",
    amount: { smpit: 110_000, smait: 110_000, salaf: 110_000 },
  },
  {
    label: "Buku Khot",
    amount: { smpit: 25_000 },
  },
  {
    label: "Mosba & OSIS",
    amount: { smpit: 150_000, smait: 160_000, salaf: 50_000 },
  },
  {
    label: "Kesehatan",
    amount: { smpit: 80_000, smait: 80_000, salaf: 80_000 },
  },
  {
    label: "Rapor Diniyah",
    amount: { smpit: 50_000, smait: 50_000, salaf: 50_000 },
  },
  {
    label: "Kartu Santri",
    amount: { smpit: 35_000, smait: 35_000, salaf: 35_000 },
  },
];

/** Total daftar ulang tercetak pada brosur PSB 2027/2028 untuk pembanding build. */
export const BROCHURE_TOTAL: Record<UnitSlug, number> = {
  smpit: 4_600_000,
  smait: 4_935_000,
  salaf: 3_225_000,
};

export const BIAYA_PENDAFTARAN = 180_000;
export const SYAHRIYAH_PER_BULAN = 900_000;

/**
 * Asumsi 12 bulan/tahun untuk estimasi biaya tahun pertama.
 * Menunggu konfirmasi final mengenai jumlah bulan tagihan & cakupan per unit.
 */
export const BULAN_PER_TAHUN = 12;

export const SYAHRIYAH_NOTE =
  "Estimasi tahun pertama menggunakan acuan 12 bulan syahriyah (Rp 900.000/bulan) sesuai informasi awal brosur.";

export const ALUMNI_INTERNAL_SMAIT = {
  amount: 2_000_000,
  verified: false,
  note: "Terdapat ketentuan khusus alumni internal SMAIT sebesar Rp 2.000.000 (rincian cakupan harap dikonfirmasi ke panitia).",
} as const;

export const FEE_TERMS: string[] = [
  "Biaya daftar ulang belum termasuk syahriyah (SPP) bulanan.",
  "Syahriyah dibayarkan setelah santri aktif mengikuti kegiatan pondok.",
  "Biaya yang telah dibayarkan tidak dapat dikembalikan apabila calon santri mengundurkan diri.",
  "Pembayaran daftar ulang wajib dilunasi sekaligus (tidak dapat diangsur).",
];
