"use client";

import { m } from "motion/react";
import { useState } from "react";
import { CALM_EASE, MotionTabPill } from "@/components/motion/MotionPrimitives";
import { Card } from "@/components/ui/Card";
import {
  BIAYA_PENDAFTARAN,
  BROCHURE_TOTAL,
  FEE_ITEMS,
  SYAHRIYAH_PER_BULAN,
  type FeeItem,
} from "@/data/fees";
import { UNITS, type EducationUnit, type UnitSlug } from "@/data/units";
import { cn } from "@/lib/cn";
import {
  computeTotalDaftarUlang,
  formatRupiah,
} from "@/lib/fees";

interface FeeTableProps {
  units?: EducationUnit[];
  feeItems?: FeeItem[];
  brochureTotal?: Record<UnitSlug, number>;
  biayaPendaftaran?: number;
  syahriyahPerBulan?: number;
}

export function FeeTable({
  units = UNITS,
  feeItems = FEE_ITEMS,
  brochureTotal = BROCHURE_TOTAL,
  biayaPendaftaran = BIAYA_PENDAFTARAN,
  syahriyahPerBulan = SYAHRIYAH_PER_BULAN,
}: FeeTableProps) {
  const [selectedUnit, setSelectedUnit] = useState<UnitSlug>("smpit");

  const activeUnit = units.find((u) => u.slug === selectedUnit) ?? units[0];
  const activeItems = feeItems.filter(
    (item) => item.amount[activeUnit.slug] !== undefined,
  );

  return (
    <div className="space-y-6">
      {/* Mobile: Tab per unit */}
      <div className="space-y-4 md:hidden">
        <div
          role="tablist"
          aria-label="Pilih jenjang untuk melihat rincian biaya"
          className="grid grid-cols-3 gap-1.5 rounded-[var(--radius-card)] border border-line bg-surface p-1.5"
        >
          {units.map((unit) => {
            const isSelected = unit.slug === selectedUnit;
            return (
              <button
                key={unit.slug}
                role="tab"
                id={`fee-tab-${unit.slug}`}
                aria-selected={isSelected}
                aria-controls={`fee-panel-${unit.slug}`}
                type="button"
                onClick={() => setSelectedUnit(unit.slug)}
                className={cn(
                  "relative min-h-11 rounded-[var(--radius-control)] px-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30",
                  isSelected
                    ? "text-white"
                    : "text-muted hover:bg-primary-soft hover:text-primary",
                )}
              >
                {isSelected && <MotionTabPill layoutId="fee-mobile-tab" />}
                <span className="relative z-10">{unit.shortName}</span>
              </button>
            );
          })}
        </div>

        <m.div
          key={activeUnit.slug}
          role="tabpanel"
          id={`fee-panel-${activeUnit.slug}`}
          aria-labelledby={`fee-tab-${activeUnit.slug}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: CALM_EASE }}
        >
          <Card reveal={false} className="p-0 overflow-hidden">
            <div className="border-b border-line bg-primary-soft/50 px-5 py-4">
              <h3 className="font-heading text-lg font-bold text-ink">
                Rincian Biaya {activeUnit.shortName}
              </h3>
              <p className="text-sm text-muted">{activeUnit.levelLabel}</p>
            </div>

            <div className="divide-y divide-line px-5">
              {activeItems.map((item) => {
                const amount = item.amount[activeUnit.slug] ?? 0;
                const isUnconfirmed = item.unconfirmedUnits?.includes(
                  activeUnit.slug,
                );
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="text-muted">
                      {item.label}
                      {isUnconfirmed ? " *" : ""}
                    </span>
                    <span className="shrink-0 font-semibold text-ink tabular-nums">
                      {formatRupiah(amount)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2 border-t border-line bg-cream p-5 text-sm">
              <div className="flex items-center justify-between gap-3 font-bold text-primary">
                <span>Total Daftar Ulang</span>
                <span className="text-base tabular-nums">
                  {formatRupiah(
                    computeTotalDaftarUlang(
                      activeUnit.slug,
                      feeItems,
                      brochureTotal,
                    ),
                  )}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 text-muted">
                <span>Biaya Pendaftaran (awal)</span>
                <span className="font-semibold text-ink tabular-nums">
                  {formatRupiah(biayaPendaftaran)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 text-muted">
                <span>Syahriyah / bulan</span>
                <span className="font-semibold text-ink tabular-nums">
                  {formatRupiah(syahriyahPerBulan)}
                </span>
              </div>
            </div>
          </Card>
        </m.div>
      </div>

      {/* Desktop: Tabel 3 kolom jenjang */}
      <Card className="hidden overflow-hidden p-0 md:block">
        <div
          role="region"
          aria-label="Tabel rincian biaya pendidikan antar jenjang"
          tabIndex={0}
          className="overflow-x-auto focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
        >
          <table className="w-full border-collapse text-left text-sm lg:text-base">
            <thead>
              <tr className="border-b border-line bg-primary-soft/60">
                <th
                  scope="col"
                  className="px-6 py-4 font-heading font-bold text-ink"
                >
                  Komponen Biaya
                </th>
                {units.map((unit) => (
                  <th
                    key={unit.slug}
                    scope="col"
                    className="px-6 py-4 text-right font-heading font-bold text-ink"
                  >
                    <div>{unit.shortName}</div>
                    <div className="text-xs font-normal text-muted">
                      {unit.levelLabel}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {feeItems.map((item) => (
                <tr key={item.label} className="hover:bg-cream/60">
                  <th scope="row" className="px-6 py-3.5 font-medium text-ink">
                    {item.label}
                  </th>
                  {units.map((unit) => {
                    const value = item.amount[unit.slug];
                    const isUnconfirmed = item.unconfirmedUnits?.includes(
                      unit.slug,
                    );
                    return (
                      <td
                        key={unit.slug}
                        className="px-6 py-3.5 text-right font-semibold text-ink tabular-nums"
                      >
                        {value !== undefined ? (
                          <>
                            {formatRupiah(value)}
                            {isUnconfirmed ? " *" : ""}
                          </>
                        ) : (
                          <span className="font-normal text-muted">–</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-line bg-primary-soft/40">
                <th
                  scope="row"
                  className="px-6 py-4 font-heading font-bold text-primary"
                >
                  Total Daftar Ulang
                </th>
                {units.map((unit) => (
                  <td
                    key={unit.slug}
                    className="px-6 py-4 text-right font-heading text-lg font-extrabold text-primary tabular-nums"
                  >
                    {formatRupiah(
                      computeTotalDaftarUlang(
                        unit.slug,
                        feeItems,
                        brochureTotal,
                      ),
                    )}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-line bg-surface">
                <th scope="row" className="px-6 py-3.5 font-medium text-muted">
                  Biaya Pendaftaran (dibayar saat daftar)
                </th>
                {units.map((unit) => (
                  <td
                    key={unit.slug}
                    className="px-6 py-3.5 text-right font-semibold text-ink tabular-nums"
                  >
                    {formatRupiah(biayaPendaftaran)}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-line bg-surface">
                <th scope="row" className="px-6 py-3.5 font-medium text-muted">
                  Syahriyah / SPP per bulan
                </th>
                {units.map((unit) => (
                  <td
                    key={unit.slug}
                    className="px-6 py-3.5 text-right font-semibold text-ink tabular-nums"
                  >
                    {formatRupiah(syahriyahPerBulan)}
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>

      <p className="text-xs leading-relaxed text-muted">
        * Komponen bertanda bintang sedang dalam konfirmasi ulang panitia. Pada
        brosur tercetak, total SMPIT tertulis Rp 4.600.000 (selisih Rp 20.000
        dari penjumlahan rincian di atas); mohon konfirmasi nominal final saat
        daftar ulang.
      </p>
    </div>
  );
}
