import { ArrowRight } from "lucide-react";
import { StepFlow } from "@/components/shared/StepFlow";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";

export function StepFlowSection() {
  return (
    <Section id="alur" surface="surface">
      <Container className="space-y-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Alur Pendaftaran"
            title="Empat langkah pendaftaran PSB 2027/2028"
            description="Pendaftaran online dilakukan melalui portal resmi psbtebuireng4.com, atau datang langsung pada jadwal layanan offline."
          />

          <ButtonLink href="/psb" variant="secondary" className="shrink-0">
            <span>Mulai Pendaftaran</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </ButtonLink>
        </div>

        <StepFlow />
      </Container>
    </Section>
  );
}
