import {
  BROCHURE_TOTAL,
  FEE_ITEMS,
  type FeeItem,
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
 * Menghitung total biaya daftar ulang dari rincian `items` dan membandingkannya dengan `brochureTotal`.
 */
export function computeTotalDaftarUlang(
  unit: UnitSlug,
  items: FeeItem[] = FEE_ITEMS,
  brochureTotal: Record<UnitSlug, number> = BROCHURE_TOTAL,
): number {
  const computed = items.reduce(
    (sum, item) => sum + (item.amount[unit] ?? 0),
    0,
  );

  const brochure = brochureTotal[unit];
  if (computed !== brochure && !warnedUnits.has(unit)) {
    warnedUnits.add(unit);
    console.warn(
      `[fees] Total rincian daftar ulang "${unit}" (${formatRupiah(computed)}) berbeda dari total tercetak di brosur (${formatRupiah(brochure)}).`,
    );
  }

  return computed;
}

/**
 * Menghitung total biaya daftar ulang dari rincian FEE_ITEMS default.
 */
export function hitungTotalDaftarUlang(unit: UnitSlug): number {
  return computeTotalDaftarUlang(unit, FEE_ITEMS, BROCHURE_TOTAL);
}

/** Mengembalikan total daftar ulang terendah di antara ketiga jenjang. */
export function getMinimumDaftarUlang(
  items: FeeItem[] = FEE_ITEMS,
  brochureTotal: Record<UnitSlug, number> = BROCHURE_TOTAL,
): number {
  const totals: number[] = (["smpit", "smait", "salaf"] as UnitSlug[]).map(
    (unit) => computeTotalDaftarUlang(unit, items, brochureTotal),
  );
  return Math.min(...totals);
}
