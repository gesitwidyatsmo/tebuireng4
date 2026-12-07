import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant =
  | "primary-soft"
  | "accent-soft"
  | "neutral"
  | "dark-glass";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  "primary-soft": "bg-primary-soft text-primary",
  "accent-soft": "bg-accent-soft text-ink border border-accent/30",
  neutral: "bg-cream text-muted border border-line",
  "dark-glass": "bg-white/10 text-white border border-white/20",
};

export function Badge({
  children,
  variant = "primary-soft",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium",
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
