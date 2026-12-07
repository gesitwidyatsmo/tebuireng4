import { ArrowRight, Info } from "lucide-react";
import { FeeCard } from "@/components/shared/FeeCard";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { BIAYA_PENDAFTARAN, SYAHRIYAH_NOTE } from "@/data/fees";
import { UNITS } from "@/data/units";
import { formatRupiah } from "@/lib/fees";

export function FeeSection() {
  return (
    <Section id="biaya" surface="cream">
      <Container className="space-y-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Biaya Transparan"
            title="Rincian biaya pendidikan terbuka sejak awal"
            description="Orang tua dapat mengetahui biaya pendaftaran, daftar ulang, syahriyah bulanan, hingga estimasi tahun pertama sebelum mendaftar."
          />

          <ButtonLink href="/psb#biaya" variant="secondary" className="shrink-0">
            <span>Lihat Rincian Biaya</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {UNITS.map((unit) => (
            <FeeCard key={unit.slug} unit={unit} />
          ))}
        </div>

        <div className="flex items-start gap-3 rounded-[var(--radius-card)] border border-accent/30 bg-accent-soft p-5 text-sm leading-relaxed text-ink">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p>
            Biaya pendaftaran sebesar{" "}
            <span className="font-semibold tabular-nums">
              {formatRupiah(BIAYA_PENDAFTARAN)}
            </span>{" "}
            dibayarkan saat mendaftar. {SYAHRIYAH_NOTE}
          </p>
        </div>
      </Container>
    </Section>
  );
}
