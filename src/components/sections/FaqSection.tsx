import { ArrowRight } from "lucide-react";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FAQ_ITEMS, type FaqItem } from "@/data/faq";

interface FaqSectionProps {
  items?: FaqItem[];
}

export function FaqSection({ items = FAQ_ITEMS }: FaqSectionProps) {
  return (
    <Section id="faq" surface="surface">
      <Container className="grid gap-y-8 md:grid-cols-[1fr_auto] md:items-end md:gap-x-6 md:gap-y-10">
        <div className="md:col-start-1 md:row-start-1">
          <SectionHeading
            eyebrow="Tanya Jawab"
            title="Pertanyaan yang sering diajukan orang tua"
            description="Ringkasan informasi seputar jenjang pendidikan, keseharian santri di pondok, fasilitas, serta jadwal dan biaya."
          />
        </div>

        <div className="md:col-span-2 md:row-start-2">
          <FAQAccordion scope="umum" items={items} />
        </div>

        <div className="md:col-start-2 md:row-start-1 md:justify-self-end">
          <ButtonLink href="/psb#faq" variant="ghost" className="shrink-0">
            <span>Lihat semua FAQ PSB</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
