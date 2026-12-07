import type { ReactNode } from "react";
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
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-2xl space-y-3",
        isCenter && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <div className={cn("space-y-2", isCenter && "flex flex-col items-center")}>
          <p
            className={cn(
              "text-[13px] font-semibold tracking-widest uppercase",
              isDark ? "text-accent" : "text-primary",
            )}
          >
            {eyebrow}
          </p>
          <span
            className="block h-0.5 w-10 rounded-full bg-accent"
            aria-hidden="true"
          />
        </div>
      )}
      <h2
        className={cn(
          "font-heading text-[clamp(1.625rem,3vw,2.5rem)] leading-[1.2] font-bold tracking-tight",
          isDark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-prose text-base leading-relaxed md:text-[17px]",
            isDark ? "text-white/85" : "text-muted",
            isCenter && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
