import { ShieldCheck } from "lucide-react";
import { MotionReveal } from "@/components/motion/MotionPrimitives";
import { Container } from "@/components/ui/Container";
import { TRUST_BAR_ITEMS } from "@/data/site";

interface TrustBarProps {
  items?: Array<{ title: string; detail: string }>;
}

export function TrustBar({
  items = TRUST_BAR_ITEMS.map((i) => ({ ...i })),
}: TrustBarProps) {
  return (
    <section
      aria-label="Fakta kelembagaan utama"
      className="border-y border-line bg-surface py-8"
    >
      <Container>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {items.map((item, idx) => (
            <MotionReveal
              key={item.title}
              as="li"
              delay={idx * 0.05}
              y={12}
              className="flex items-start gap-3"
            >
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <div>
                <p className="font-heading text-sm font-bold text-ink">
                  {item.title}
                </p>
                <p className="text-sm leading-snug text-muted">{item.detail}</p>
              </div>
            </MotionReveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
