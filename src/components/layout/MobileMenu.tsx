"use client";

import Link from "next/link";
import { ChevronDown, MessageCircle, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useEffect, useState } from "react";
import { CALM_EASE } from "@/components/motion/MotionPrimitives";
import { useSmoothScroll } from "@/components/motion/MotionProvider";
import { BrandMark } from "@/components/shared/BrandMark";
import { ButtonLink } from "@/components/ui/Button";
import { OFFICIAL_WHATSAPP, type ContactPerson } from "@/data/contacts";
import { NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/cn";
import { waLink } from "@/lib/links";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
  officialWhatsapp?: ContactPerson;
  ctaLabel?: string;
  ctaHref?: string;
}

export function MobileMenu({
  isOpen,
  onClose,
  pathname,
  officialWhatsapp = OFFICIAL_WHATSAPP,
  ctaLabel = "Daftar PSB 2027",
  ctaHref = "/psb",
}: MobileMenuProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>("Jenjang");
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stop();
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, stop, start]);

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          key="mobile-menu-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.24, ease: CALM_EASE }}
          className="fixed inset-0 z-50 flex flex-col bg-cream lg:hidden"
        >
      <div className="flex min-h-14 items-center justify-between border-b border-line px-5">
        <Link
          href="/"
          onClick={onClose}
          className="rounded-[var(--radius-control)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
        >
          <BrandMark />
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup menu navigasi"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] text-ink hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
        >
          <X className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <nav
        aria-label="Navigasi utama mobile"
        className="flex-1 overflow-y-auto px-5 py-6"
      >
        <ul className="divide-y divide-line">
          <li>
            <Link
              href="/"
              onClick={onClose}
              className={cn(
                "flex min-h-12 items-center font-heading text-lg font-bold",
                pathname === "/" ? "text-primary" : "text-ink",
              )}
            >
              Beranda
            </Link>
          </li>

          {NAV_ITEMS.map((item) => {
            if (item.children && item.children.length > 0) {
              const expanded = openDropdown === item.label;
              return (
                <li key={item.label} className="py-1">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setOpenDropdown(expanded ? null : item.label)
                    }
                    className="flex min-h-12 w-full items-center justify-between font-heading text-lg font-bold text-ink"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 text-primary transition-transform duration-200",
                        expanded && "rotate-180",
                      )}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <ul className="mb-2 space-y-1 pl-4">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={onClose}
                            className={cn(
                              "flex min-h-11 items-center rounded-[var(--radius-control)] px-3 text-base font-medium",
                              pathname === child.href
                                ? "bg-primary-soft text-primary"
                                : "text-muted hover:text-ink",
                            )}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            }

            if (!item.href) return null;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "flex min-h-12 items-center font-heading text-lg font-bold",
                    pathname === item.href ? "text-primary" : "text-ink",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="space-y-3 border-t border-line bg-surface px-5 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
        <div className="text-sm text-muted">
          <p className="font-medium text-ink">WhatsApp Panitia PSB</p>
          <p>
            {officialWhatsapp.phoneDisplay} ({officialWhatsapp.name})
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3">
          <ButtonLink
            href={waLink(undefined, officialWhatsapp.waNumber)}
            external
            variant="whatsapp"
            onClick={onClose}
          >
            <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Tanya via WhatsApp</span>
          </ButtonLink>
          <ButtonLink href={ctaHref} variant="primary" onClick={onClose}>
            {ctaLabel}
          </ButtonLink>
        </div>
      </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
