"use client";

import { useSyncExternalStore } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ACADEMIC_YEAR, GELOMBANG_LIST, type Gelombang } from "@/data/ppdb";
import { cn } from "@/lib/cn";
import {
  formatRentangTanggalID,
  formatTanggalID,
  getStatusGelombang,
  type PpdbStatus,
} from "@/lib/ppdb";

const subscribe = () => () => {};
const SERVER_STATUS: PpdbStatus | null = null;
const waveStatusCache = new Map<string, PpdbStatus>();

function getCachedWaveStatus(
  waves: Gelombang[],
  academicYear: string,
): PpdbStatus {
  const now = new Date();
  const dayKey = `${now.getUTCFullYear()}-${now.getUTCMonth()}-${now.getUTCDate()}`;
  const waveSig = waves
    .map((w) => `${w.id}:${w.daftarMulai}:${w.daftarSelesai}`)
    .join("|");
  const cacheKey = `${dayKey}::${academicYear}::${waveSig}`;
  const existing = waveStatusCache.get(cacheKey);
  if (existing) return existing;

  const computed = getStatusGelombang(now, waves, academicYear);
  waveStatusCache.set(cacheKey, computed);
  return computed;
}

interface ScheduleWavesProps {
  waves?: Gelombang[];
  academicYear?: string;
}

export function ScheduleWaves({
  waves = GELOMBANG_LIST,
  academicYear = ACADEMIC_YEAR,
}: ScheduleWavesProps) {
  const clientStatus = useSyncExternalStore(
    subscribe,
    () => getCachedWaveStatus(waves, academicYear),
    () => SERVER_STATUS,
  );

  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-8">
      {waves.map((wave, idx) => {
        const isHighlighted = clientStatus?.gelombang.id === wave.id;
        const badgeLabel = isHighlighted
          ? clientStatus.status === "dibuka"
            ? "Sedang Dibuka"
            : clientStatus.status === "akan-dibuka"
              ? "Gelombang Berikutnya"
              : "Selesai"
          : null;

        return (
          <Card
            key={wave.id}
            delayIndex={idx}
            className={cn(
              "flex flex-col gap-5",
              isHighlighted && "border-primary ring-2 ring-primary/15",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
              <h3 className="font-heading text-xl font-bold text-ink">
                {wave.nama}
              </h3>
              {badgeLabel && (
                <Badge
                  variant={
                    clientStatus?.status === "dibuka"
                      ? "primary-soft"
                      : "accent-soft"
                  }
                >
                  {badgeLabel}
                </Badge>
              )}
            </div>

            <dl className="space-y-3 text-sm md:text-base">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <dt className="text-muted">Pendaftaran</dt>
                <dd className="font-semibold text-ink">
                  {formatRentangTanggalID(wave.daftarMulai, wave.daftarSelesai)}
                </dd>
              </div>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <dt className="text-muted">Tes Masuk</dt>
                <dd className="font-semibold text-ink">
                  {formatTanggalID(wave.tes)}
                </dd>
              </div>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <dt className="text-muted">Pengumuman</dt>
                <dd className="font-semibold text-ink">
                  {formatTanggalID(wave.pengumuman)}
                </dd>
              </div>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <dt className="text-muted">Daftar Ulang</dt>
                <dd
                  className={
                    wave.daftarUlang
                      ? "font-semibold text-ink"
                      : "font-medium text-muted"
                  }
                >
                  {wave.daftarUlang
                    ? formatRentangTanggalID(
                        wave.daftarUlang.mulai,
                        wave.daftarUlang.selesai,
                      )
                    : "Segera diumumkan panitia"}
                </dd>
              </div>
            </dl>
          </Card>
        );
      })}
    </div>
  );
}
