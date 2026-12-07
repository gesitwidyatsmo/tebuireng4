import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CardProps {
  children: ReactNode;
  interactive?: boolean;
  className?: string;
}

export function Card({
  children,
  interactive = false,
  className,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border border-line bg-surface p-6 shadow-[var(--shadow-card)]",
        interactive &&
          "transition-all duration-200 ease-out md:hover:-translate-y-0.5 md:hover:shadow-[var(--shadow-card-hover)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
