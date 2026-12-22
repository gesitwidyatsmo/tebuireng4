import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import {
  BROCHURE_TOTAL,
  FEE_ITEMS,
  SYAHRIYAH_PER_BULAN,
  type FeeItem,
} from "@/data/fees";
import type { EducationUnit, UnitSlug } from "@/data/units";
import {
  computeTotalDaftarUlang,
  formatRupiah,
} from "@/lib/fees";

interface FeeCardProps {
  unit: EducationUnit;
  defaultOpen?: boolean;
  feeItems?: FeeItem[];
  brochureTotal?: Record<UnitSlug, number>;
  syahriyahPerBulan?: number;
}

export function FeeCard({
  unit,
  defaultOpen = false,
  feeItems = FEE_ITEMS,
  brochureTotal = BROCHURE_TOTAL,
  syahriyahPerBulan = SYAHRIYAH_PER_BULAN,
}: FeeCardProps) {
  const daftarUlang = computeTotalDaftarUlang(
    unit.slug,
    feeItems,
    brochureTotal,
  );
  const items = feeItems.filter((item) => item.amount[unit.slug] !== undefined);

  return (
    <Card className="flex h-full flex-col justify-between gap-5">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-xl font-bold text-ink">
              {unit.shortName}
            </h3>
            <p className="text-sm text-muted">{unit.levelLabel}</p>
          </div>
          <Badge variant="accent-soft">Terbuka</Badge>
        </div>

        <div className="rounded-[var(--radius-control)] bg-cream p-4">
          <p className="text-xs font-medium tracking-wide text-muted uppercase">
            Total Daftar Ulang
          </p>
          <p className="mt-1 font-heading text-2xl font-extrabold text-primary tabular-nums">
            {formatRupiah(daftarUlang)}
          </p>
          <p className="mt-2 text-sm text-muted">
            Syahriyah:{" "}
            <span className="font-semibold text-ink tabular-nums">
              {formatRupiah(syahriyahPerBulan)}/bulan
            </span>
          </p>
        </div>

        <details open={defaultOpen} className="group border-t border-line pt-2">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 [&::-webkit-details-marker]:hidden">
            <span>Lihat rincian {items.length} komponen</span>
            <ChevronDown
              className="h-4 w-4 transition-transform duration-200 group-open:rotate-180"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </summary>
          <ul className="mt-3 space-y-2 border-t border-line pt-3 text-sm">
            {items.map((item) => {
              const amount = item.amount[unit.slug] ?? 0;
              const isUnconfirmed = item.unconfirmedUnits?.includes(unit.slug);
              return (
                <li
                  key={item.label}
                  className="flex items-start justify-between gap-3"
                >
                  <span className="text-muted">
                    {item.label}
                    {isUnconfirmed ? " *" : ""}
                  </span>
                  <span className="shrink-0 font-semibold text-ink tabular-nums">
                    {formatRupiah(amount)}
                  </span>
                </li>
              );
            })}
          </ul>
          {items.some((item) => item.unconfirmedUnits?.includes(unit.slug)) && (
            <p className="mt-2 text-xs text-muted">
              * Komponen bertanda bintang sedang dalam konfirmasi ulang panitia.
            </p>
          )}
        </details>
      </div>
    </Card>
  );
}
