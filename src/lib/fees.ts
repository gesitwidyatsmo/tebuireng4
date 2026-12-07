import {
  BIAYA_PENDAFTARAN,
  BROCHURE_TOTAL,
  BULAN_PER_TAHUN,
  FEE_ITEMS,
  SYAHRIYAH_PER_BULAN,
} from "@/data/fees";
import type { UnitSlug } from "@/data/units";

const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const warnedUnits = new Set<UnitSlug>();

/** Memformat angka ke format Rupiah Indonesia tanpa desimal. */
export function formatRupiah(amount: number): string {
  return rupiahFormatter.format(amount);
}

/**
 * Menghitung total biaya daftar ulang dari rincian FEE_ITEMS.
 * Mengeluarkan peringatan build/runtime jika hasil hitung berbeda dari BROCHURE_TOTAL.
 */
export function hitungTotalDaftarUlang(unit: UnitSlug): number {
  const computed = FEE_ITEMS.reduce(
    (sum, item) => sum + (item.amount[unit] ?? 0),
    0,
  );

  const brochure = BROCHURE_TOTAL[unit];
  if (computed !== brochure && !warnedUnits.has(unit)) {
    warnedUnits.add(unit);
    console.warn(
      `[fees] Total rincian daftar ulang "${unit}" (${formatRupiah(computed)}) berbeda dari total tercetak di brosur (${formatRupiah(brochure)}).`,
    );
  }

  return computed;
}

/** Menghitung estimasi total biaya tahun pertama (pendaftaran + daftar ulang + syahriyah). */
export function estimasiTahunPertama(unit: UnitSlug): number {
  return (
    BIAYA_PENDAFTARAN +
    hitungTotalDaftarUlang(unit) +
    SYAHRIYAH_PER_BULAN * BULAN_PER_TAHUN
  );
}

/** Mengembalikan total daftar ulang terendah di antara ketiga jenjang. */
export function getMinimumDaftarUlang(): number {
  const totals: number[] = (["smpit", "smait", "salaf"] as UnitSlug[]).map(
    (unit) => hitungTotalDaftarUlang(unit),
  );
  return Math.min(...totals);
}
