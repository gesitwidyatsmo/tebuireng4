"use client";

import { useSyncExternalStore } from "react";
import { Badge } from "@/components/ui/Badge";
import { ACADEMIC_YEAR, GELOMBANG_LIST, type Gelombang } from "@/data/ppdb";
import { cn } from "@/lib/cn";
import { getStatusGelombang, type PpdbStatus } from "@/lib/ppdb";

const NEUTRAL_SERVER_STATUS: PpdbStatus | null = null;
const subscribe = () => () => {};
const statusCache = new Map<string, PpdbStatus>();

function getCachedClientStatus(
  waves: Gelombang[],
  academicYear: string,
): PpdbStatus {
  const now = new Date();
  const dayKey = `${now.getUTCFullYear()}-${now.getUTCMonth()}-${now.getUTCDate()}`;
  const waveSig = waves
    .map((w) => `${w.id}:${w.daftarMulai}:${w.daftarSelesai}`)
    .join("|");
  const cacheKey = `${dayKey}::${academicYear}::${waveSig}`;
  const existing = statusCache.get(cacheKey);
  if (existing) return existing;

  const computed = getStatusGelombang(now, waves, academicYear);
  statusCache.set(cacheKey, computed);
  return computed;
}

interface StatusPSBBadgeProps {
  tone?: "light" | "dark";
  className?: string;
  waves?: Gelombang[];
  academicYear?: string;
}

export function StatusPSBBadge({
  tone = "light",
  className,
  waves = GELOMBANG_LIST,
  academicYear = ACADEMIC_YEAR,
}: StatusPSBBadgeProps) {
  const status = useSyncExternalStore(
    subscribe,
    () => getCachedClientStatus(waves, academicYear),
    () => NEUTRAL_SERVER_STATUS,
  );

  const label = status
    ? status.label
    : `PSB ${academicYear} · Informasi Pendaftaran`;
  const isOpen = status?.status === "dibuka";
  const isUpcoming = status?.status === "akan-dibuka";

  return (
    <Badge
      variant={tone === "dark" ? "dark-glass" : "primary-soft"}
      className={className}
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        {isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75 motion-reduce:animate-none" />
        )}
        <span
          className={cn(
            "relative inline-flex h-2.5 w-2.5 rounded-full",
            isOpen
              ? "bg-success"
              : isUpcoming
                ? "bg-accent"
                : "bg-muted",
          )}
        />
      </span>
      <span>{label}</span>
    </Badge>
  );
}
