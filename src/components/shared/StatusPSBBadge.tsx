"use client";

import { useSyncExternalStore } from "react";
import { Badge } from "@/components/ui/Badge";
import { ACADEMIC_YEAR } from "@/data/ppdb";
import { cn } from "@/lib/cn";
import { getStatusGelombang, type PpdbStatus } from "@/lib/ppdb";

const NEUTRAL_SERVER_STATUS: PpdbStatus | null = null;
const subscribe = () => () => {};

let cachedDayKey = "";
let cachedStatus: PpdbStatus | null = null;

function getClientStatus(): PpdbStatus {
  const now = new Date();
  const key = `${now.getUTCFullYear()}-${now.getUTCMonth()}-${now.getUTCDate()}`;
  if (!cachedStatus || cachedDayKey !== key) {
    cachedDayKey = key;
    cachedStatus = getStatusGelombang(now);
  }
  return cachedStatus;
}

interface StatusPSBBadgeProps {
  tone?: "light" | "dark";
  className?: string;
}

export function StatusPSBBadge({
  tone = "light",
  className,
}: StatusPSBBadgeProps) {
  const status = useSyncExternalStore(
    subscribe,
    getClientStatus,
    () => NEUTRAL_SERVER_STATUS,
  );

  const label = status
    ? status.label
    : `PSB ${ACADEMIC_YEAR} · Informasi Pendaftaran`;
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
