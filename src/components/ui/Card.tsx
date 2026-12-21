"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import {
  CALM_EASE,
  COMFORTABLE_VIEWPORT,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

interface CardProps {
  children: ReactNode;
  interactive?: boolean;
  /** Nonaktifkan animasi scroll-reveal untuk card di atas lipatan atau di dalam tab dinamis. */
  reveal?: boolean;
  /** Nonaktifkan efek angkat saat hover untuk panel statis seperti dashboard admin. */
  hoverLift?: boolean;
  /** Urutan card dalam grid untuk stagger entrance yang rapi. */
  delayIndex?: number;
  className?: string;
}

const CARD_CLASSES =
  "rounded-[var(--radius-card)] border border-line bg-surface p-6 shadow-[var(--shadow-card)] transition-colors duration-200 md:hover:border-primary/30";

export function Card({
  children,
  interactive = false,
  reveal = true,
  hoverLift = true,
  delayIndex = 0,
  className,
}: CardProps) {
  const delay = Math.min(delayIndex * 0.08, 0.36);
  const classes = cn(
    CARD_CLASSES,
    interactive && "group",
    className,
  );

  const isStatic = !reveal && !hoverLift && !interactive;
  if (isStatic) {
    return <div className={classes}>{children}</div>;
  }

  return (
    <m.div
      initial={reveal ? { opacity: 0, y: 28, scale: 0.98 } : false}
      whileInView={reveal ? { opacity: 1, y: 0, scale: 1 } : undefined}
      viewport={reveal ? COMFORTABLE_VIEWPORT : undefined}
      transition={{
        duration: 0.58,
        delay,
        ease: CALM_EASE,
      }}
      whileHover={
        interactive
          ? {
              y: -6,
              scale: 1.01,
              boxShadow: "0 16px 36px rgb(6 59 48 / 0.14)",
              transition: { type: "spring", stiffness: 300, damping: 22 },
            }
          : hoverLift
            ? {
                y: -3,
                boxShadow: "0 10px 26px rgb(6 59 48 / 0.09)",
                transition: { type: "spring", stiffness: 320, damping: 26 },
              }
            : undefined
      }
      whileTap={interactive ? { scale: 0.99 } : undefined}
      className={classes}
    >
      {children}
    </m.div>
  );
}
