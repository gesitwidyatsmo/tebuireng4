"use client";

import { Calendar, Clock, Repeat } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useState } from "react";
import {
  CALM_EASE,
  COMFORTABLE_VIEWPORT,
  MotionTabPill,
} from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  ANNUAL_ACTIVITIES,
  DAILY_SCHEDULE,
  WEEKLY_ACTIVITIES,
  type DailyActivity,
} from "@/data/schedule";
import { cn } from "@/lib/cn";

type ScheduleTab = "harian" | "mingguan" | "tahunan";

const TABS: { id: ScheduleTab; label: string; icon: typeof Clock }[] = [
  { id: "harian", label: "Harian", icon: Clock },
  { id: "mingguan", label: "Mingguan", icon: Repeat },
  { id: "tahunan", label: "Tahunan", icon: Calendar },
];

const TAB_ORDER: Record<ScheduleTab, number> = {
  harian: 0,
  mingguan: 1,
  tahunan: 2,
};

const panelVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 20 : -20,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.26, ease: CALM_EASE },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -20 : 20,
    transition: { duration: 0.18, ease: CALM_EASE },
  }),
};

interface DailyTimelineProps {
  dailySchedule?: DailyActivity[];
  weeklyActivities?: string[];
  annualActivities?: string[];
}

export function DailyTimeline({
  dailySchedule = DAILY_SCHEDULE,
  weeklyActivities = WEEKLY_ACTIVITIES,
  annualActivities = ANNUAL_ACTIVITIES,
}: DailyTimelineProps) {
  const [activeTab, setActiveTab] = useState<ScheduleTab>("harian");
  const [direction, setDirection] = useState(1);
  const [hasSwitchedTab, setHasSwitchedTab] = useState(false);
  const [showAllDaily, setShowAllDaily] = useState(false);

  const visibleDaily = showAllDaily
    ? dailySchedule
    : dailySchedule.filter((item) => item.isHighlight);

  const handleSelectTab = (nextTab: ScheduleTab) => {
    if (nextTab === activeTab) return;
    setDirection(TAB_ORDER[nextTab] > TAB_ORDER[activeTab] ? 1 : -1);
    setHasSwitchedTab(true);
    setActiveTab(nextTab);
  };

  let extraIndex = 0;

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
              onClick={() => handleSelectTab(tab.id)}
              className={cn(
                "relative inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[var(--radius-control)] px-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 sm:px-4 sm:text-sm",
                isSelected
                  ? "text-white"
                  : "text-muted hover:bg-primary-soft hover:text-primary",
              )}
            >
              {isSelected && <MotionTabPill layoutId="daily-timeline-tab" />}
              <Icon
                className="relative z-10 hidden h-4 w-4 sm:block"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" custom={direction} initial={false}>
        {activeTab === "harian" && (
          <m.div
            key="harian"
            custom={direction}
            variants={panelVariants}
            initial="enter"
            animate="center"
            exit="exit"
            role="tabpanel"
            id="panel-harian"
            aria-labelledby="tab-harian"
            className="space-y-4"
          >
            <Card reveal={false} className="p-5 md:p-8">
              <ol className="relative space-y-3 border-l-2 border-primary-soft pl-6">
                {visibleDaily.map((item, idx) => {
                  const isNewlyExpanded = showAllDaily && !item.isHighlight;
                  const delay = isNewlyExpanded
                    ? Math.min(extraIndex++ * 0.045, 0.3)
                    : Math.min(idx * 0.05, 0.35);

                  const shouldAnimateImmediately =
                    hasSwitchedTab || isNewlyExpanded;

                  return (
                    <m.li
                      key={item.time}
                      initial={{ opacity: 0, x: -14, y: 6 }}
                      animate={
                        shouldAnimateImmediately
                          ? { opacity: 1, x: 0, y: 0 }
                          : undefined
                      }
                      whileInView={
                        shouldAnimateImmediately
                          ? undefined
                          : { opacity: 1, x: 0, y: 0 }
                      }
                      viewport={
                        shouldAnimateImmediately
                          ? undefined
                          : COMFORTABLE_VIEWPORT
                      }
                      transition={{
                        duration: 0.4,
                        delay,
                        ease: CALM_EASE,
                      }}
                      className="group relative rounded-[var(--radius-control)] px-2.5 py-2 -ml-2.5 transition-colors duration-150 hover:bg-cream/80"
                    >
                      <span
                        className="absolute -left-[21px] top-3.5 h-3 w-3 rounded-full border-2 border-primary bg-surface transition-transform duration-200 group-hover:scale-125 group-hover:bg-accent"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
                        <span className="inline-flex w-fit shrink-0 rounded-md bg-primary-soft/75 px-2.5 py-0.5 font-mono text-xs font-semibold text-primary tabular-nums transition-colors duration-150 group-hover:bg-primary group-hover:text-white sm:w-36 sm:justify-center sm:text-sm">
                          {item.time} WIB
                        </span>
                        <span className="text-base text-ink">
                          {item.activity}
                        </span>
                      </div>
                    </m.li>
                  );
                })}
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
                : `Lihat ${dailySchedule.length} kegiatan harian`}
            </Button>
          </m.div>
        )}

        {activeTab === "mingguan" && (
          <m.div
            key="mingguan"
            custom={direction}
            variants={panelVariants}
            initial="enter"
            animate="center"
            exit="exit"
            role="tabpanel"
            id="panel-mingguan"
            aria-labelledby="tab-mingguan"
          >
            <Card reveal={false} className="p-5 md:p-8">
              <ul className="grid gap-3 md:grid-cols-2">
                {weeklyActivities.map((activity, idx) => (
                  <m.li
                    key={activity}
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.38,
                      delay: Math.min(idx * 0.055, 0.35),
                      ease: CALM_EASE,
                    }}
                    whileHover={{
                      y: -2,
                      boxShadow: "0 6px 18px rgb(6 59 48 / 0.07)",
                      transition: { type: "spring", stiffness: 320, damping: 24 },
                    }}
                    className="flex items-start gap-3 rounded-[var(--radius-control)] border border-transparent bg-cream p-4 text-base text-ink transition-colors duration-150 hover:border-primary/20"
                  >
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{activity}</span>
                  </m.li>
                ))}
              </ul>
            </Card>
          </m.div>
        )}

        {activeTab === "tahunan" && (
          <m.div
            key="tahunan"
            custom={direction}
            variants={panelVariants}
            initial="enter"
            animate="center"
            exit="exit"
            role="tabpanel"
            id="panel-tahunan"
            aria-labelledby="tab-tahunan"
          >
            <Card reveal={false} className="p-5 md:p-8">
              <ul className="grid gap-3 md:grid-cols-2">
                {annualActivities.map((activity, idx) => (
                  <m.li
                    key={activity}
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.38,
                      delay: Math.min(idx * 0.055, 0.35),
                      ease: CALM_EASE,
                    }}
                    whileHover={{
                      y: -2,
                      boxShadow: "0 6px 18px rgb(6 59 48 / 0.07)",
                      transition: { type: "spring", stiffness: 320, damping: 24 },
                    }}
                    className="flex items-start gap-3 rounded-[var(--radius-control)] border border-transparent bg-cream p-4 text-base text-ink transition-colors duration-150 hover:border-primary/20"
                  >
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <span>{activity}</span>
                  </m.li>
                ))}
              </ul>
            </Card>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
