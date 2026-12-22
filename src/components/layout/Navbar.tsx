"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { CALM_EASE } from "@/components/motion/MotionPrimitives";
import { BrandMark } from "@/components/shared/BrandMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OFFICIAL_WHATSAPP, type ContactPerson } from "@/data/contacts";
import { NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/cn";

interface NavbarProps {
  officialWhatsapp?: ContactPerson;
  ctaLabel?: string;
  ctaHref?: string;
}

export function Navbar({
  officialWhatsapp = OFFICIAL_WHATSAPP,
  ctaLabel = "Daftar PSB 2027",
  ctaHref = "/psb",
}: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDesktopDropdown(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDesktopDropdown(null);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur-sm">
        <Container className="flex min-h-14 items-center justify-between gap-4 md:min-h-[72px]">
          <Link
            href="/"
            className="rounded-[var(--radius-control)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
          >
            <BrandMark />
          </Link>

          <nav
            ref={dropdownRef}
            aria-label="Navigasi utama"
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              if (item.children && item.children.length > 0) {
                const isOpen = desktopDropdown === item.label;
                const isChildActive = item.children.some(
                  (c) => pathname === c.href,
                );

                return (
                  <div key={item.label} className="relative">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      onClick={() =>
                        setDesktopDropdown(isOpen ? null : item.label)
                      }
                      className={cn(
                        "inline-flex min-h-11 items-center gap-1 rounded-[var(--radius-control)] px-2 text-sm font-medium whitespace-nowrap transition-colors hover:bg-primary-soft hover:text-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 xl:gap-1.5 xl:px-3.5 xl:text-[15px]",
                        isChildActive ? "text-primary" : "text-ink",
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          isOpen && "rotate-180",
                        )}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <m.div
                          role="menu"
                          initial={{ opacity: 0, y: 6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.98 }}
                          transition={{ duration: 0.16, ease: CALM_EASE }}
                          className="absolute left-0 top-full mt-2 w-52 origin-top-left rounded-[var(--radius-card)] border border-line bg-surface p-2 shadow-[var(--shadow-card-hover)]"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              role="menuitem"
                              onClick={() => setDesktopDropdown(null)}
                              className={cn(
                                "flex min-h-11 items-center rounded-[var(--radius-control)] px-3 text-sm font-medium transition-colors hover:bg-primary-soft hover:text-primary",
                                pathname === child.href
                                  ? "bg-primary-soft text-primary"
                                  : "text-ink",
                              )}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              if (!item.href) return null;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-[var(--radius-control)] px-2 text-sm font-medium whitespace-nowrap transition-colors hover:bg-primary-soft hover:text-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 xl:px-3.5 xl:text-[15px]",
                    pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(`${item.href}/`))
                      ? "bg-primary-soft text-primary"
                      : "text-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ButtonLink
              href={ctaHref}
              variant="primary"
              size="sm"
              className="whitespace-nowrap md:min-h-11 md:px-4 md:text-sm xl:px-5 xl:text-[15px]"
            >
              <span className="md:hidden">Daftar</span>
              <span className="hidden md:inline">{ctaLabel}</span>
            </ButtonLink>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] border border-line bg-surface text-ink hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
        officialWhatsapp={officialWhatsapp}
        ctaLabel={ctaLabel}
        ctaHref={ctaHref}
      />
    </>
  );
}
