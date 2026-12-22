import { BookOpenCheck } from "lucide-react";
import { MotionReveal } from "@/components/motion/MotionPrimitives";
import { UnitCard } from "@/components/shared/UnitCard";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { BROCHURE_TOTAL, FEE_ITEMS, type FeeItem } from "@/data/fees";
import {
  MADRASAH_DINIYAH,
  UNITS,
  type EducationUnit,
  type UnitSlug,
} from "@/data/units";

interface UnitCardsSectionProps {
  units?: EducationUnit[];
  madrasahDiniyah?: {
    name: string;
    summary: string;
    subjects: readonly string[];
  };
  feeItems?: FeeItem[];
  brochureTotal?: Record<UnitSlug, number>;
}

export function UnitCardsSection({
  units = UNITS,
  madrasahDiniyah = MADRASAH_DINIYAH,
  feeItems = FEE_ITEMS,
  brochureTotal = BROCHURE_TOTAL,
}: UnitCardsSectionProps) {
  return (
    <Section id="jenjang" surface="surface">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Pilihan Jenjang"
          title="Tiga jalur pendidikan dalam satu lingkungan pesantren"
          description="Ayah/Bunda dapat memilih jenjang sesuai kebutuhan pendidikan Ananda — sekolah formal terpadu maupun pendalaman kitab kuning penuh."
        />

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {units.map((unit, idx) => (
            <UnitCard
              key={unit.slug}
              unit={unit}
              delayIndex={idx}
              feeItems={feeItems}
              brochureTotal={brochureTotal}
            />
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
                {madrasahDiniyah.name}: Wajib untuk Semua Santri
              </p>
              <p className="text-sm text-muted">
                {madrasahDiniyah.summary} Materi:{" "}
                {madrasahDiniyah.subjects.join(", ")}.
              </p>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
