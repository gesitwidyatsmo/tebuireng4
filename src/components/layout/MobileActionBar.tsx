"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useEffect, useState } from "react";
import { CALM_EASE } from "@/components/motion/MotionPrimitives";
import { ButtonLink } from "@/components/ui/Button";
import { psbFormUrl, waLink } from "@/lib/links";

export function MobileActionBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isPsbPage = pathname === "/psb";

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          key="mobile-action-bar"
          aria-label={isPsbPage ? "Aksi cepat pendaftaran" : "Aksi cepat"}
          initial={{ y: 88, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 88, opacity: 0 }}
          transition={{ duration: 0.28, ease: CALM_EASE }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgb(6_59_48_/_0.08)] backdrop-blur-sm md:hidden"
        >
          <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
            <ButtonLink
              href={waLink()}
              external
              hideExternalIcon
              variant="whatsapp"
              size="md"
              className="px-3 text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Tanya via WA</span>
            </ButtonLink>

            {isPsbPage ? (
              <ButtonLink
                href={psbFormUrl("mobile-bar")}
                external
                variant="primary"
                size="md"
                className="px-3 text-sm"
              >
                Daftar
              </ButtonLink>
            ) : (
              <ButtonLink
                href="/psb"
                variant="primary"
                size="md"
                className="px-3 text-sm"
              >
                Info PSB
              </ButtonLink>
            )}
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
