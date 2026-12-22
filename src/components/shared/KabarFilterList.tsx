"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import { useState } from "react";
import { MotionTabPill } from "@/components/motion/MotionPrimitives";
import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import {
  KABAR_CATEGORIES,
  KABAR_ITEMS,
  type KabarCategory,
  type KabarItem,
} from "@/data/kabar";
import { cn } from "@/lib/cn";

type FilterValue = "Semua" | KabarCategory;

interface KabarFilterListProps {
  items?: KabarItem[];
}

export function KabarFilterList({ items = KABAR_ITEMS }: KabarFilterListProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterValue>("Semua");

  const filteredItems =
    selectedCategory === "Semua"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter kategori kabar pondok"
        className="flex flex-wrap gap-2"
      >
        {KABAR_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "relative inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30",
                isSelected
                  ? "border-transparent text-white"
                  : "border-line bg-surface text-ink hover:bg-primary-soft hover:text-primary",
              )}
            >
              {isSelected && (
                <MotionTabPill
                  layoutId="kabar-filter-tab"
                  className="rounded-full"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {filteredItems.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredItems.map((item, index) => (
            <Card
              key={item.slug}
              interactive
              delayIndex={index}
              className="flex h-full flex-col overflow-hidden p-0"
            >
              {item.image ? (
                <div className="aspect-[16/10] w-full overflow-hidden bg-primary-soft/40">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    priority={index === 0}
                    fetchPriority={index === 0 ? "high" : undefined}
                    loading={index === 0 ? undefined : "lazy"}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out md:group-hover:scale-[1.04]"
                  />
                </div>
              ) : (
                <PlaceholderImage
                  label={`Dokumentasi ${item.category}`}
                  aspectClass="aspect-[16/10]"
                />
              )}

              <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      variant={
                        item.category === "Pengumuman"
                          ? "accent-soft"
                          : "primary-soft"
                      }
                    >
                      {item.category}
                    </Badge>
                    <span className="text-xs font-medium text-muted">
                      {item.dateLabel}
                    </span>
                  </div>

                  <h2 className="font-heading text-lg leading-snug font-bold text-ink md:text-xl">
                    <Link
                      href={`/kabar/${item.slug}`}
                      className="hover:text-primary focus-visible:outline-none focus-visible:underline"
                    >
                      {item.title}
                    </Link>
                  </h2>

                  <p className="text-sm leading-relaxed text-muted md:text-base">
                    {item.excerpt}
                  </p>
                </div>

                <Link
                  href={`/kabar/${item.slug}`}
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>Baca selengkapnya</span>
                  <ArrowRight
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="flex flex-col items-start gap-3 border-dashed p-6 md:p-8">
          <div className="flex items-center gap-2 text-primary">
            <Newspaper className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            <p className="font-heading text-lg font-bold text-ink">
              Belum ada arsip untuk kategori {selectedCategory}
            </p>
          </div>
          <p className="max-w-prose text-sm leading-relaxed text-muted md:text-base">
            Dokumentasi prestasi santri dan kabar kegiatan terbaru sedang
            dihimpun oleh pengurus pondok agar seluruh informasi yang tampil
            terverifikasi resmi.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("Semua")}
            className="inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline"
          >
            Tampilkan semua kabar &rarr;
          </button>
        </Card>
      )}
    </div>
  );
}
