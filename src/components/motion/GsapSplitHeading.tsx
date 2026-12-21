"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMemo, useRef } from "react";
import { cn } from "@/lib/cn";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

interface GsapSplitHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  immediate?: boolean;
  delay?: number;
}

/**
 * Memecah judul per kata dengan masking vertikal halus via GSAP ScrollTrigger.
 * Teks utuh tetap tersedia via `.sr-only` agar screen reader membaca satu kalimat natural.
 */
export function GsapSplitHeading({
  text,
  as = "h2",
  className,
  immediate = false,
  delay = 0,
}: GsapSplitHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const words = useMemo(() => text.trim().split(/\s+/), [text]);

  useGSAP(
    () => {
      const container = headingRef.current;
      if (!container) return;

      const wordEls = container.querySelectorAll<HTMLElement>("[data-gsap-word]");
      if (wordEls.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (immediate) {
          gsap.from(wordEls, {
            yPercent: 115,
            opacity: 0,
            duration: 0.72,
            delay,
            stagger: 0.055,
            ease: "power3.out",
            clearProps: "transform,opacity,willChange",
          });
          return;
        }

        gsap.from(wordEls, {
          yPercent: 115,
          opacity: 0,
          duration: 0.75,
          delay,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "transform,opacity,willChange",
          scrollTrigger: {
            trigger: container,
            start: "top 76%",
            toggleActions: "play none none none",
          },
        });
      });

      return () => mm.revert();
    },
    { scope: headingRef, dependencies: [text, immediate, delay] },
  );

  const Tag = as;

  return (
    <Tag ref={headingRef} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            <span className="inline-block overflow-hidden py-[0.06em] -my-[0.06em] align-top">
              <span data-gsap-word className="inline-block will-change-transform">
                {word}
              </span>
            </span>
            {index < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </Tag>
  );
}

interface GsapSectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Header section terpadu dengan animasi GSAP:
 * eyebrow masuk lembut, garis aksen emas melebar, judul muncul per kata, lalu deskripsi.
 * Mulai terpicu saat judul masuk area pandang nyaman (`top 76%`), bukan di pinggir bawah layar.
 */
export function GsapSectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: GsapSectionHeaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const words = useMemo(() => title.trim().split(/\s+/), [title]);
  const isCenter = align === "center";
  const isDark = tone === "dark";

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const eyebrowEl = root.querySelector<HTMLElement>("[data-gsap-eyebrow]");
      const accentEl = root.querySelector<HTMLElement>("[data-gsap-accent]");
      const wordEls = root.querySelectorAll<HTMLElement>("[data-gsap-word]");
      const descEl = root.querySelector<HTMLElement>("[data-gsap-desc]");

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 76%",
            toggleActions: "play none none none",
          },
        });

        if (eyebrowEl) {
          tl.from(
            eyebrowEl,
            {
              y: 14,
              opacity: 0,
              duration: 0.45,
              ease: "power2.out",
              clearProps: "transform,opacity",
            },
            0,
          );
        }

        if (accentEl) {
          tl.from(
            accentEl,
            {
              scaleX: 0,
              transformOrigin: isCenter ? "center center" : "left center",
              duration: 0.55,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.08,
          );
        }

        if (wordEls.length > 0) {
          tl.from(
            wordEls,
            {
              yPercent: 115,
              opacity: 0,
              duration: 0.75,
              stagger: 0.055,
              ease: "power3.out",
              clearProps: "transform,opacity,willChange",
            },
            0.12,
          );
        }

        if (descEl) {
          tl.from(
            descEl,
            {
              y: 16,
              opacity: 0,
              duration: 0.55,
              ease: "power2.out",
              clearProps: "transform,opacity",
            },
            0.3,
          );
        }
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [title, isCenter] },
  );

  return (
    <div
      ref={rootRef}
      className={cn(
        "max-w-2xl space-y-3",
        isCenter && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <div className={cn("space-y-2", isCenter && "flex flex-col items-center")}>
          <p
            data-gsap-eyebrow
            className={cn(
              "text-[13px] font-semibold tracking-widest uppercase",
              isDark ? "text-accent" : "text-primary",
            )}
          >
            {eyebrow}
          </p>
          <span
            data-gsap-accent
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
        <span className="sr-only">{title}</span>
        <span aria-hidden="true">
          {words.map((word, index) => (
            <span key={`${word}-${index}`}>
              <span className="inline-block overflow-hidden py-[0.06em] -my-[0.06em] align-top">
                <span data-gsap-word className="inline-block will-change-transform">
                  {word}
                </span>
              </span>
              {index < words.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      </h2>
      {description && (
        <p
          data-gsap-desc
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

interface GsapCountUpProps {
  value: number;
  startFrom?: number;
  suffix?: string;
  className?: string;
}

/**
 * Animasi angka naik halus via GSAP ScrollTrigger (mis. tahun peresmian & metrik pondok).
 */
export function GsapCountUp({
  value,
  startFrom = 0,
  suffix = "",
  className,
}: GsapCountUpProps) {
  const numRef = useRef<HTMLSpanElement | null>(null);

  useGSAP(
    () => {
      const el = numRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const counter = { current: startFrom };
        gsap.to(counter, {
          current: value,
          duration: 1.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.current)}${suffix}`;
          },
        });
      });

      return () => mm.revert();
    },
    { scope: numRef, dependencies: [value, startFrom, suffix] },
  );

  return (
    <span ref={numRef} className={className}>
      {value}
      {suffix}
    </span>
  );
}
