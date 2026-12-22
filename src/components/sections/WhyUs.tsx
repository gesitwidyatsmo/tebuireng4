import { BookOpen, Building2, Clock, Landmark } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { WHY_US_ITEMS } from "@/data/site";

const WHY_ICONS = [Landmark, BookOpen, Clock, Building2] as const;

interface WhyUsProps {
  items?: Array<{ title: string; description: string }>;
}

export function WhyUs({
  items = WHY_US_ITEMS.map((i) => ({ ...i })),
}: WhyUsProps) {
  return (
    <Section surface="cream">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Karakter Pendidikan"
          title="Menjaga sanad Tebuireng, membentuk kebiasaan harian yang tertata"
          description="Setiap aspek pengasuhan dirancang agar ilmu agama, pendidikan formal, dan adab keseharian berjalan beriringan."
        />

        <div className="grid gap-5 md:grid-cols-2 md:gap-8">
          {items.map((item, idx) => {
            const Icon = WHY_ICONS[idx % WHY_ICONS.length];
            return (
              <Card
                key={item.title}
                delayIndex={idx}
                className="flex items-start gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-primary-soft text-primary">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-heading text-lg font-bold text-ink md:text-xl">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
