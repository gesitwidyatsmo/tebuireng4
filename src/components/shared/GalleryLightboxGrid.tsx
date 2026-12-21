"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SantriCutout } from "@/components/shared/SantriCutout";
import {
  GALLERY_FILTER_GROUPS,
  type GalleryFilterGroup,
  type GalleryItem,
} from "@/data/gallery";
import { cn } from "@/lib/cn";

interface GalleryLightboxGridProps {
  items: GalleryItem[];
  enableFilter?: boolean;
}

type FilterValue = "Semua" | GalleryFilterGroup;

export function GalleryLightboxGrid({
  items,
  enableFilter = false,
}: GalleryLightboxGridProps) {
  const [selectedGroup, setSelectedGroup] = useState<FilterValue>("Semua");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastTriggerIndex = useRef<number | null>(null);

  const visibleItems =
    enableFilter && selectedGroup !== "Semua"
      ? items.filter((item) => item.filterGroup === selectedGroup)
      : items;

  const openLightbox = (index: number) => {
    lastTriggerIndex.current = index;
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    const idx = lastTriggerIndex.current;
    if (idx !== null) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[idx]?.focus();
      });
    }
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleItems.length) % visibleItems.length,
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length,
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        showPrev();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  return (
    <div className="space-y-6">
      {enableFilter && (
        <div
          role="tablist"
          aria-label="Filter kategori galeri foto pondok"
          className="flex flex-wrap gap-2"
        >
          {GALLERY_FILTER_GROUPS.map((group) => {
            const isSelected = selectedGroup === group;
            return (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedGroup(group);
                  setActiveIndex(null);
                }}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30",
                  isSelected
                    ? "border-primary bg-primary text-white"
                    : "border-line bg-surface text-ink hover:bg-primary-soft hover:text-primary",
                )}
              >
                {group}
              </button>
            );
          })}
        </div>
      )}

      <div className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        {visibleItems.map((item, index) => (
          <button
            key={item.id}
            ref={(el) => {
              triggerRefs.current[index] = el;
            }}
            type="button"
            onClick={() => openLightbox(index)}
            aria-label={`Perbesar foto: ${item.title}`}
            className={cn(
              "group relative mb-3 block w-full break-inside-avoid cursor-pointer overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface text-left shadow-[var(--shadow-card)] transition-shadow duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:mb-4 md:hover:shadow-[var(--shadow-card-hover)]",
              item.aspectClass,
            )}
          >
            {item.image.isCutout ? (
              <SantriCutout
                alt={item.image.alt}
                aspectClass="h-full w-full"
              />
            ) : (
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-300 ease-out md:group-hover:scale-[1.04]"
              />
            )}

            <span
              className="pointer-events-none absolute top-2.5 right-2.5 z-20 hidden h-8 w-8 items-center justify-center rounded-full bg-primary-dark/75 text-white opacity-0 backdrop-blur-xs transition-opacity md:flex md:group-hover:opacity-100 md:group-focus-visible:opacity-100"
              aria-hidden="true"
            >
              <Expand className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </button>
        ))}
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau foto ${activeIndex + 1} dari ${visibleItems.length}`}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/90 p-4 backdrop-blur-xs sm:p-6"
        >
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm font-medium text-white/85 tabular-nums">
              {activeIndex + 1} / {visibleItems.length}
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Tutup pratinjau foto"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/50"
            >
              <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center py-4">
            <div
              className="flex max-h-full max-w-full flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              {activeItem.image.isCutout ? (
                <div className="w-full max-w-2xl overflow-hidden rounded-[var(--radius-card)] shadow-2xl">
                  <SantriCutout
                    alt={activeItem.image.alt}
                    aspectClass="aspect-[4/3] max-h-[72vh]"
                    priority
                  />
                </div>
              ) : (
                <Image
                  src={activeItem.image.src}
                  alt={activeItem.image.alt}
                  width={activeItem.image.width}
                  height={activeItem.image.height}
                  priority
                  className="max-h-[74vh] w-auto max-w-full rounded-[var(--radius-card)] object-contain shadow-2xl"
                />
              )}

              <p className="text-center font-heading text-base leading-snug font-semibold text-white sm:text-lg">
                {activeItem.title}
              </p>
            </div>
          </div>

          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-center gap-3 pt-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Foto sebelumnya"
              className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-[var(--radius-control)] border border-white/25 bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/50"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Foto berikutnya"
              className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-[var(--radius-control)] border border-white/25 bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/50"
            >
              <span>Berikutnya</span>
              <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
