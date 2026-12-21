import type { ReactNode } from "react";
import { GsapSectionHeader } from "@/components/motion/GsapSplitHeading";
import { cn } from "@/lib/cn";

export type SectionSurface =
  | "cream"
  | "surface"
  | "primary-dark"
  | "primary-soft";

interface SectionProps {
  id?: string;
  children: ReactNode;
  surface?: SectionSurface;
  compact?: boolean;
  className?: string;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  cream: "bg-cream text-ink",
  surface: "bg-surface text-ink",
  "primary-dark": "bg-primary-dark text-white",
  "primary-soft": "bg-primary-soft text-ink",
};

export function Section({
  id,
  children,
  surface = "cream",
  compact = false,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-x-clip",
        compact ? "py-12 md:py-16" : "py-16 md:py-24",
        SURFACE_CLASSES[surface],
        className,
      )}
    >
      {children}
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <GsapSectionHeader
      eyebrow={eyebrow}
      title={title}
      description={description}
      align={align}
      tone={tone}
      className={className}
    />
  );
}
