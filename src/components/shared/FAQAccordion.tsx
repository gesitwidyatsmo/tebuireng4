import { Accordion } from "@/components/ui/Accordion";
import { FAQ_ITEMS, type FaqItem } from "@/data/faq";

interface FAQAccordionProps {
  scope?: FaqItem["scope"] | "all";
  className?: string;
}

export function FAQAccordion({
  scope = "all",
  className,
}: FAQAccordionProps) {
  const items =
    scope === "all"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.scope === scope);

  return <Accordion items={items} className={className} />;
}
