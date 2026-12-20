import type { Metadata } from "next";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { FaqSection } from "@/components/sections/FaqSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { Hero } from "@/components/sections/Hero";
import { KabarPreviewSection } from "@/components/sections/KabarPreviewSection";
import { PpdbSummarySection } from "@/components/sections/PpdbSummarySection";
import { ProfileSummarySection } from "@/components/sections/ProfileSummarySection";
import { ProgramSection } from "@/components/sections/ProgramSection";
import { ScheduleSection } from "@/components/sections/ScheduleSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { UnitCardsSection } from "@/components/sections/UnitCardsSection";
import { WhyUs } from "@/components/sections/WhyUs";
import { OFFICIAL_WHATSAPP } from "@/data/contacts";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: {
    absolute: "Pondok Pesantren Tebuireng 4 Al-Ishlah | Riau",
  },
  description:
    "Pondok Pesantren Tebuireng 4 Al-Ishlah di Kuala Gading, Indragiri Hulu, Riau. Unit SMPIT, SMAIT, dan Salaf dengan Madrasah Diniyah. Info PSB 2027/2028.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "id_ID",
    type: "website",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE.name,
  url: SITE.url,
  foundingDate: SITE.establishedDate,
  description: SITE.description,
  telephone: `+${OFFICIAL_WHATSAPP.waNumber}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.district,
    addressRegion: `${SITE.address.regency}, ${SITE.address.province}`,
    addressCountry: "ID",
  },
};

export default function HomePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd),
        }}
      />
      <Hero />
      <TrustBar />
      <ProfileSummarySection />
      <UnitCardsSection />
      <WhyUs />
      <ScheduleSection />
      <ProgramSection />
      <GallerySection />
      <KabarPreviewSection />
      <PpdbSummarySection />
      <FaqSection />
      <ClosingCTA />
    </main>
  );
}
