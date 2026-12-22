import { ArrowRight } from "lucide-react";
import { DailyTimeline } from "@/components/shared/DailyTimeline";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import {
  ANNUAL_ACTIVITIES,
  DAILY_SCHEDULE,
  WEEKLY_ACTIVITIES,
  type DailyActivity,
} from "@/data/schedule";

interface ScheduleSectionProps {
  dailySchedule?: DailyActivity[];
  weeklyActivities?: string[];
  annualActivities?: string[];
}

export function ScheduleSection({
  dailySchedule = DAILY_SCHEDULE,
  weeklyActivities = WEEKLY_ACTIVITIES,
  annualActivities = ANNUAL_ACTIVITIES,
}: ScheduleSectionProps) {
  return (
    <Section id="jadwal-kegiatan" surface="surface">
      <Container className="grid gap-y-8 md:grid-cols-[1fr_auto] md:items-end md:gap-x-6 md:gap-y-10">
        <div className="md:col-start-1 md:row-start-1">
          <SectionHeading
            eyebrow="Kehidupan Santri"
            title="Sehari di Pesantren Tebuireng 4"
            description="Ritme harian santri tersusun dari sholat berjamaah, belajar di sekolah formal, Madrasah Diniyah, hingga sorogan Al-Qur'an dan mutholaah malam."
          />
        </div>

        <div className="md:col-span-2 md:row-start-2">
          <DailyTimeline
            dailySchedule={dailySchedule}
            weeklyActivities={weeklyActivities}
            annualActivities={annualActivities}
          />
        </div>

        <div className="md:col-start-2 md:row-start-1 md:justify-self-end">
          <ButtonLink
            href="/kepesantrenan"
            variant="secondary"
            className="w-full shrink-0 sm:w-auto"
          >
            <span>Kehidupan Kepesantrenan</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
