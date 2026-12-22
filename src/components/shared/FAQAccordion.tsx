import { Accordion } from "@/components/ui/Accordion";
import { FAQ_ITEMS, type FaqItem } from "@/data/faq";

interface FAQAccordionProps {
  scope?: FaqItem["scope"] | "all";
  items?: FaqItem[];
  className?: string;
}

export function FAQAccordion({
  scope = "all",
  items = FAQ_ITEMS,
  className,
}: FAQAccordionProps) {
  const filtered =
    scope === "all" ? items : items.filter((item) => item.scope === scope);

  return <Accordion items={filtered} className={className} />;
}
