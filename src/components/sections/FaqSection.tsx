import { ArrowRight } from "lucide-react";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";

export function FaqSection() {
  return (
    <Section id="faq" surface="surface">
      <Container className="space-y-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Tanya Jawab"
            title="Pertanyaan yang sering diajukan orang tua"
            description="Ringkasan informasi seputar jenjang pendidikan, keseharian santri di pondok, fasilitas, serta jadwal dan biaya."
          />

          <ButtonLink href="/psb#faq" variant="ghost" className="shrink-0 self-start md:self-end">
            <span>Lihat semua FAQ PSB</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </ButtonLink>
        </div>

        <FAQAccordion scope="umum" />
      </Container>
    </Section>
  );
}
