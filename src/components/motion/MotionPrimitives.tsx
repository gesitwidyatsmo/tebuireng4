"use client";

import { m, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const CALM_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Margin bawah -18% memastikan animasi Motion baru terpicu saat elemen
 * sudah naik ke area pandang yang nyaman, bukan di 1px paling bawah layar.
 */
export const COMFORTABLE_VIEWPORT = {
  once: true,
  amount: "some" as const,
  margin: "0px 0px -18% 0px" as const,
};

interface MotionRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "article";
}

/**
 * Wrapper Motion untuk elemen non-card (banner, foto bingkai, item daftar)
 * yang masuk dengan tenang saat memasuki viewport.
 */
export function MotionReveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
}: MotionRevealProps) {
  const props: HTMLMotionProps<"div"> = {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: COMFORTABLE_VIEWPORT,
    transition: {
      duration: 0.56,
      delay: Math.min(delay, 0.38),
      ease: CALM_EASE,
    },
    className,
  };

  if (as === "li") {
    return <m.li {...(props as HTMLMotionProps<"li">)}>{children}</m.li>;
  }
  if (as === "article") {
    return (
      <m.article {...(props as HTMLMotionProps<"article">)}>
        {children}
      </m.article>
    );
  }
  return <m.div {...props}>{children}</m.div>;
}

interface MotionInteractiveBoxProps {
  children: ReactNode;
  delayIndex?: number;
  className?: string;
}

/**
 * Pembungkus item link/foto yang butuh animasi masuk + lift halus saat hover.
 */
export function MotionInteractiveBox({
  children,
  delayIndex = 0,
  className,
}: MotionInteractiveBoxProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={COMFORTABLE_VIEWPORT}
      transition={{
        duration: 0.52,
        delay: Math.min(delayIndex * 0.07, 0.34),
        ease: CALM_EASE,
      }}
      whileHover={{
        y: -5,
        transition: { type: "spring", stiffness: 300, damping: 22 },
      }}
      whileTap={{ scale: 0.985 }}
      className={cn(className)}
    >
      {children}
    </m.div>
  );
}

interface MotionTabPillProps {
  layoutId: string;
  className?: string;
}

/**
 * Indikator tab aktif berbasis shared-element `layoutId` agar perpindahan tab terasa mulus.
 */
export function MotionTabPill({ layoutId, className }: MotionTabPillProps) {
  return (
    <m.span
      layoutId={layoutId}
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      className={cn(
        "absolute inset-0 rounded-[var(--radius-control)] bg-primary",
        className,
      )}
      aria-hidden="true"
    />
  );
}
