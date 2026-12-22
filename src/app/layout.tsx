import type { Metadata } from "next";
import { Inter, Noto_Naskh_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Navbar } from "@/components/layout/Navbar";
import { PublicShell } from "@/components/layout/PublicShell";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SITE } from "@/data/site";
import {
  getContactsData,
  getPsbData,
  getSiteContent,
  getUnitsData,
} from "@/lib/repositories/content";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const naskh = Noto_Naskh_Arabic({
  variable: "--font-naskh",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.name,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  twitter: {
    card: "summary_large_image",
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [siteBundle, psbData, contactsData, units] = await Promise.all([
    getSiteContent(),
    getPsbData(),
    getContactsData(),
    getUnitsData(),
  ]);

  const navCta =
    siteBundle.heroSettings.mode === "profil"
      ? siteBundle.heroSettings.primaryCta
      : { label: `Daftar PSB ${psbData.academicYear.split("/")[0]}`, href: "/psb" };

  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${inter.variable} ${naskh.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-control)] focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold focus:text-ink focus:shadow-lg"
          >
            Lewati ke konten utama
          </a>
          <PublicShell
            navbar={
              <Navbar
                officialWhatsapp={contactsData.officialWhatsapp}
                ctaLabel={navCta.label}
                ctaHref={navCta.href}
              />
            }
            footer={
              <Footer
                site={siteBundle.site}
                officialWhatsapp={contactsData.officialWhatsapp}
                offlineRegistration={psbData.offlineRegistration}
                academicYear={psbData.academicYear}
                units={units}
              />
            }
            mobileBar={
              <MobileActionBar
                officialWaNumber={contactsData.officialWhatsapp.waNumber}
                psbFormBaseUrl={psbData.formUrl}
              />
            }
          >
            {children}
          </PublicShell>
        </MotionProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
