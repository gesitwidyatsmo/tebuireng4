import { DailyTimeline } from "@/components/shared/DailyTimeline";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";

export function ScheduleSection() {
  return (
    <Section id="jadwal-kegiatan" surface="cream">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Kehidupan Santri"
          title="Sehari di Pesantren Tebuireng 4"
          description="Ritme harian santri tersusun dari sholat berjamaah, belajar di sekolah formal, Madrasah Diniyah, hingga sorogan Al-Qur'an dan mutholaah malam."
        />

        <DailyTimeline />
      </Container>
    </Section>
  );
}
