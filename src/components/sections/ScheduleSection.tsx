import { ArrowRight } from "lucide-react";
import { DailyTimeline } from "@/components/shared/DailyTimeline";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";

export function ScheduleSection() {
  return (
    <Section id="jadwal-kegiatan" surface="surface">
      <Container className="space-y-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Kehidupan Santri"
            title="Sehari di Pesantren Tebuireng 4"
            description="Ritme harian santri tersusun dari sholat berjamaah, belajar di sekolah formal, Madrasah Diniyah, hingga sorogan Al-Qur'an dan mutholaah malam."
          />

          <ButtonLink href="/kepesantrenan" variant="secondary" className="shrink-0">
            <span>Kehidupan Kepesantrenan</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </ButtonLink>
        </div>

        <DailyTimeline />
      </Container>
    </Section>
  );
}
