import { BookOpenCheck } from "lucide-react";
import { MotionReveal } from "@/components/motion/MotionPrimitives";
import { UnitCard } from "@/components/shared/UnitCard";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { MADRASAH_DINIYAH, UNITS } from "@/data/units";

export function UnitCardsSection() {
  return (
    <Section id="jenjang" surface="surface">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Pilihan Jenjang"
          title="Tiga jalur pendidikan dalam satu lingkungan pesantren"
          description="Ayah/Bunda dapat memilih jenjang sesuai kebutuhan pendidikan Ananda — sekolah formal terpadu maupun pendalaman kitab kuning penuh."
        />

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {UNITS.map((unit, idx) => (
            <UnitCard key={unit.slug} unit={unit} delayIndex={idx} />
          ))}
        </div>

        <MotionReveal
          delay={0.12}
          className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-primary/20 bg-primary-soft/60 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6"
        >
          <div className="flex items-start gap-3">
            <BookOpenCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-primary"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-heading text-base font-bold text-ink">
                {MADRASAH_DINIYAH.name}: Wajib untuk Semua Santri
              </p>
              <p className="text-sm text-muted">
                {MADRASAH_DINIYAH.summary} Materi:{" "}
                {MADRASAH_DINIYAH.subjects.join(", ")}.
              </p>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
