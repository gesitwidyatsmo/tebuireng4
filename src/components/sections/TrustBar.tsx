import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { TRUST_BAR_ITEMS } from "@/data/site";

export function TrustBar() {
  return (
    <section
      aria-label="Fakta kelembagaan utama"
      className="border-y border-line bg-surface py-8"
    >
      <Container>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {TRUST_BAR_ITEMS.map((item) => (
            <li key={item.title} className="flex items-start gap-3">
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
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
