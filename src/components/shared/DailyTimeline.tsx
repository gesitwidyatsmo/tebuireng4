"use client";

import { Calendar, Clock, Repeat } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  ANNUAL_ACTIVITIES,
  DAILY_SCHEDULE,
  WEEKLY_ACTIVITIES,
} from "@/data/schedule";
import { cn } from "@/lib/cn";

type ScheduleTab = "harian" | "mingguan" | "tahunan";

const TABS: { id: ScheduleTab; label: string; icon: typeof Clock }[] = [
  { id: "harian", label: "Harian", icon: Clock },
  { id: "mingguan", label: "Mingguan", icon: Repeat },
  { id: "tahunan", label: "Tahunan", icon: Calendar },
];

export function DailyTimeline() {
  const [activeTab, setActiveTab] = useState<ScheduleTab>("harian");
  const [showAllDaily, setShowAllDaily] = useState(false);

  const visibleDaily = showAllDaily
    ? DAILY_SCHEDULE
    : DAILY_SCHEDULE.filter((item) => item.isHighlight);

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Pilih jenis jadwal kegiatan santri"
        className="grid w-full grid-cols-3 gap-1 rounded-[var(--radius-card)] border border-line bg-surface p-1.5 sm:inline-flex sm:w-auto sm:gap-1.5"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls={`panel-${tab.id}`}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[var(--radius-control)] px-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 sm:px-4 sm:text-sm",
                isSelected
                  ? "bg-primary text-white"
                  : "text-muted hover:bg-primary-soft hover:text-primary",
              )}
            >
              <Icon
                className="hidden h-4 w-4 sm:block"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === "harian" && (
        <div
          role="tabpanel"
          id="panel-harian"
          aria-labelledby="tab-harian"
          className="space-y-4"
        >
          <Card className="p-5 md:p-8">
            <ol className="relative space-y-5 border-l-2 border-primary-soft pl-6">
              {visibleDaily.map((item) => (
                <li key={item.time} className="relative">
                  <span
                    className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-surface"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
                    <span className="inline-flex w-fit shrink-0 rounded-md bg-primary-soft/75 px-2.5 py-0.5 font-mono text-xs font-semibold text-primary tabular-nums sm:w-36 sm:justify-center sm:text-sm">
                      {item.time} WIB
                    </span>
                    <span className="text-base text-ink">{item.activity}</span>
                  </div>
                </li>
              ))}
            </ol>
          </Card>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowAllDaily((prev) => !prev)}
            className="w-full py-2.5 sm:w-auto"
          >
            {showAllDaily
              ? "Tampilkan 8 titik ringkas"
              : `Lihat ${DAILY_SCHEDULE.length} kegiatan harian`}
          </Button>
        </div>
      )}

      {activeTab === "mingguan" && (
        <div
          role="tabpanel"
          id="panel-mingguan"
          aria-labelledby="tab-mingguan"
        >
          <Card className="p-5 md:p-8">
            <ul className="grid gap-3 md:grid-cols-2">
              {WEEKLY_ACTIVITIES.map((activity) => (
                <li
                  key={activity}
                  className="flex items-start gap-3 rounded-[var(--radius-control)] bg-cream p-4 text-base text-ink"
                >
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}

      {activeTab === "tahunan" && (
        <div
          role="tabpanel"
          id="panel-tahunan"
          aria-labelledby="tab-tahunan"
        >
          <Card className="p-5 md:p-8">
            <ul className="grid gap-3 md:grid-cols-2">
              {ANNUAL_ACTIVITIES.map((activity) => (
                <li
                  key={activity}
                  className="flex items-start gap-3 rounded-[var(--radius-control)] bg-cream p-4 text-base text-ink"
                >
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}
    </div>
  );
}
