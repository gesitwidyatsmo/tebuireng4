"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { OFFICIAL_WHATSAPP } from "@/data/contacts";
import { PSB_FORM_URL } from "@/data/ppdb";
import { psbFormUrl, waLink } from "@/lib/links";

interface MobileActionBarProps {
  officialWaNumber?: string;
  psbFormBaseUrl?: string;
}

export function MobileActionBar({
  officialWaNumber = OFFICIAL_WHATSAPP.waNumber,
  psbFormBaseUrl = PSB_FORM_URL,
}: MobileActionBarProps) {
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

  if (!visible) return null;

  const isPsbPage = pathname === "/psb";

  return (
    <div
      aria-label={isPsbPage ? "Aksi cepat pendaftaran" : "Aksi cepat"}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgb(6_59_48_/_0.08)] backdrop-blur-sm md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <ButtonLink
          href={waLink(undefined, officialWaNumber)}
          external
          hideExternalIcon
          variant="whatsapp"
          size="md"
          className="px-3 text-sm"
        >
          <MessageCircle
            className="h-4 w-4 shrink-0"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>Tanya via WA</span>
        </ButtonLink>

        {isPsbPage ? (
          <ButtonLink
            href={psbFormUrl("mobile-bar", psbFormBaseUrl)}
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
    </div>
  );
}
