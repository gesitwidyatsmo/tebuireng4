"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect } from "react";
import { GA_MEASUREMENT_ID, trackEvent } from "@/lib/analytics";

export function GoogleAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") ?? "";
      if (href.includes("psbtebuireng4.com")) {
        trackEvent("click_daftar_psb", {
          page_path: pathname,
          link_url: href,
        });
      } else if (href.includes("wa.me/")) {
        trackEvent("click_whatsapp", {
          page_path: pathname,
          link_url: href,
        });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [pathname]);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    const feeElement = document.getElementById("biaya");
    if (!feeElement) return;

    let tracked = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (tracked) return;
        if (entries.some((entry) => entry.isIntersecting)) {
          tracked = true;
          trackEvent("view_biaya", { page_path: pathname });
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(feeElement);
    return () => observer.disconnect();
  }, [pathname]);

  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}
