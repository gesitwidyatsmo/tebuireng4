"use client";

import { Ban, CheckCircle2, Luggage, MessageCircle } from "lucide-react";
import { m } from "motion/react";
import { useState } from "react";
import { CALM_EASE, MotionTabPill } from "@/components/motion/MotionPrimitives";
import { CopyButton } from "@/components/shared/CopyButton";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { OFFICIAL_WHATSAPP } from "@/data/contacts";
import { PACKING_GUIDES, type GenderTrack, type PackingGuide } from "@/data/packing";
import { ACADEMIC_YEAR } from "@/data/ppdb";
import { cn } from "@/lib/cn";
import { waLink } from "@/lib/links";

interface PackingGuideTabsProps {
  guides?: PackingGuide[];
  academicYear?: string;
  officialWaNumber?: string;
}

export function PackingGuideTabs({
  guides = PACKING_GUIDES,
  academicYear = ACADEMIC_YEAR,
  officialWaNumber = OFFICIAL_WHATSAPP.waNumber,
}: PackingGuideTabsProps) {
  const [selectedGender, setSelectedGender] = useState<GenderTrack>("putra");

  const activeGuide =
    guides.find((guide) => guide.id === selectedGender) ?? guides[0];

  const copyText = [
    `Perlengkapan Masuk Pondok (${activeGuide.label}) — PP Tebuireng 4 Al-Ishlah ${academicYear}`,
    "",
    "PERALATAN YANG HARUS DIBAWA:",
    ...activeGuide.requiredItems.map(
      (entry, index) =>
        `${index + 1}. ${entry.item}${entry.quantity ? ` (${entry.quantity})` : ""} — ${entry.note}`,
    ),
    "",
    "BARANG YANG DILARANG:",
    ...activeGuide.prohibitedItems.map(
      (entry, index) => `${index + 1}. ${entry}`,
    ),
  ].join("\n");

  const waMessage = `Assalamu'alaikum, saya ingin menanyakan detail perlengkapan masuk pondok untuk ${activeGuide.label} (PSB ${academicYear}).`;

  return (
    <div className="space-y-6">
      {/* Tab Putra / Putri */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Pilih daftar perlengkapan berdasarkan santri putra atau putri"
          className="grid w-full grid-cols-2 gap-1.5 rounded-[var(--radius-card)] border border-line bg-surface p-1.5 sm:max-w-xs"
        >
          {guides.map((guide) => {
            const isSelected = guide.id === selectedGender;
            return (
              <button
                key={guide.id}
                role="tab"
                id={`packing-tab-${guide.id}`}
                aria-selected={isSelected}
                aria-controls={`packing-panel-${guide.id}`}
                type="button"
                onClick={() => setSelectedGender(guide.id)}
                className={cn(
                  "relative min-h-11 rounded-[var(--radius-control)] px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30",
                  isSelected
                    ? "text-white"
                    : "text-muted hover:bg-primary-soft hover:text-primary",
                )}
              >
                {isSelected && <MotionTabPill layoutId="packing-gender-tab" />}
                <span className="relative z-10">{guide.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-muted sm:text-sm">
          <Badge variant="primary-soft">
            {activeGuide.requiredItems.length} item wajib
          </Badge>
          <Badge variant="accent-soft">
            {activeGuide.prohibitedItems.length} barang dilarang
          </Badge>
        </div>
      </div>

      {/* Konten Tab Aktif */}
      <m.div
        key={activeGuide.id}
        role="tabpanel"
        id={`packing-panel-${activeGuide.id}`}
        aria-labelledby={`packing-tab-${activeGuide.id}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: CALM_EASE }}
        className="space-y-6"
      >
        {/* 1. Daftar Peralatan yang Harus Dibawa */}
        <Card reveal={false} className="overflow-hidden p-0">
          <div className="flex flex-col gap-2 border-b border-line bg-primary-soft/50 px-5 py-4 md:flex-row md:items-center md:justify-between md:px-6">
            <div className="flex items-start gap-3">
              <Luggage
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-heading text-lg font-bold text-ink md:text-xl">
                  Peralatan yang Harus Dibawa ({activeGuide.label})
                </h3>
                <p className="text-sm text-muted">{activeGuide.summary}</p>
              </div>
            </div>
          </div>

          {/* Mobile list (360px friendly) */}
          <ol className="divide-y divide-line md:hidden">
            {activeGuide.requiredItems.map((entry, idx) => (
              <li key={entry.item} className="flex items-start gap-3 px-5 py-3.5">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary tabular-nums">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-ink">
                      {entry.item}
                    </p>
                    {entry.quantity && (
                      <span className="shrink-0 rounded-full bg-cream px-2.5 py-0.5 text-xs font-semibold text-primary tabular-nums">
                        {entry.quantity}
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-muted">
                    {entry.note}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-line bg-cream/70 text-xs font-semibold tracking-wider text-muted uppercase">
                  <th scope="col" className="w-14 px-6 py-3.5 text-center">
                    No
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Jenis Barang
                  </th>
                  <th scope="col" className="w-36 px-4 py-3.5">
                    Jumlah
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    Keterangan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-sm">
                {activeGuide.requiredItems.map((entry, idx) => (
                  <tr
                    key={entry.item}
                    className="transition-colors hover:bg-cream/40"
                  >
                    <td className="px-6 py-3.5 text-center font-medium text-muted tabular-nums">
                      {idx + 1}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-ink">
                      {entry.item}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-primary tabular-nums">
                      {entry.quantity ?? "—"}
                    </td>
                    <td className="px-6 py-3.5 leading-relaxed text-muted">
                      {entry.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* 2. Barang-Barang yang Dilarang */}
        <Card
          reveal={false}
          className="space-y-4 border-danger/30 bg-danger/[0.03] p-5 md:p-6"
        >
          <div className="flex items-start gap-3">
            <Ban
              className="mt-0.5 h-5 w-5 shrink-0 text-danger"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <div>
              <h3 className="font-heading text-lg font-bold text-ink">
                Barang-Barang yang Dilarang ({activeGuide.label})
              </h3>
              <p className="text-sm text-muted">
                Mohon tidak membawa barang berikut saat masuk ke lingkungan
                pesantren:
              </p>
            </div>
          </div>

          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {activeGuide.prohibitedItems.map((item, idx) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-[var(--radius-control)] border border-danger/20 bg-surface px-3.5 py-2.5 text-sm text-ink"
              >
                <span className="mt-0.5 font-mono text-xs font-bold text-danger tabular-nums">
                  {idx + 1}.
                </span>
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* 3. Tombol Salin & WhatsApp */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-xs text-muted sm:text-sm">
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-primary"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>
              Sesuai daftar resmi Panitia PSB Tahun Pelajaran {academicYear}.
            </span>
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <CopyButton
              textToCopy={copyText}
              label={`Salin Daftar ${activeGuide.shortLabel}`}
              copiedLabel={`Daftar ${activeGuide.shortLabel} Tersalin!`}
              size="md"
            />
            <ButtonLink
              href={waLink(waMessage, officialWaNumber)}
              external
              variant="whatsapp"
            >
              <MessageCircle
                className="h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Tanya Panitia via WA</span>
            </ButtonLink>
          </div>
        </div>
      </m.div>
    </div>
  );
}
