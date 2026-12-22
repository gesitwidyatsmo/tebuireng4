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
import { SITE } from "@/data/site";
import {
  getContactsData,
  getFaqData,
  getFeesData,
  getPsbData,
  getPublishedKabarPosts,
  getScheduleData,
  getSiteContent,
  getUnitsData,
  getVisibleGalleryItems,
} from "@/lib/repositories/content";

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

export default async function HomePage() {
  const [
    siteBundle,
    units,
    psb,
    fees,
    contacts,
    schedule,
    gallery,
    kabar,
    faq,
  ] = await Promise.all([
    getSiteContent(),
    getUnitsData(),
    getPsbData(),
    getFeesData(),
    getContactsData(),
    getScheduleData(),
    getVisibleGalleryItems(),
    getPublishedKabarPosts(),
    getFaqData(),
  ]);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteBundle.site.name,
    url: siteBundle.site.url,
    foundingDate: siteBundle.site.establishedDate,
    description: siteBundle.site.description,
    telephone: `+${contacts.officialWhatsapp.waNumber}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteBundle.site.address.street,
      addressLocality: siteBundle.site.address.district,
      addressRegion: `${siteBundle.site.address.regency}, ${siteBundle.site.address.province}`,
      addressCountry: "ID",
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd),
        }}
      />
      <Hero
        settings={siteBundle.heroSettings}
        headline={siteBundle.heroCopy.headline}
        subheadline={siteBundle.heroCopy.subheadline}
        heroImage={siteBundle.siteMedia.heroCutout}
        waves={psb.waves}
        academicYear={psb.academicYear}
      />
      <TrustBar items={siteBundle.trustBarItems} />
      <ProfileSummarySection
        nspp={siteBundle.site.nspp}
        foundingLead={siteBundle.foundingHistory.lead}
        visi={siteBundle.visiMisi.visi}
        historyStats={siteBundle.historyStats}
        facilities={siteBundle.facilities}
        media={siteBundle.siteMedia.profileSummary}
      />
      <UnitCardsSection
        units={units}
        madrasahDiniyah={siteBundle.madrasahDiniyah}
        feeItems={fees.items}
        brochureTotal={fees.brochureTotal}
      />
      <WhyUs items={siteBundle.whyUsItems} />
      <ScheduleSection
        dailySchedule={schedule.daily}
        weeklyActivities={schedule.weekly}
        annualActivities={schedule.annual}
      />
      <ProgramSection programs={schedule.programs} />
      <GallerySection items={gallery} maxItems={siteBundle.maxHomeGalleryItems} />
      <KabarPreviewSection items={kabar} />
      <PpdbSummarySection
        academicYear={psb.academicYear}
        waves={psb.waves}
        offlineRegistration={psb.offlineRegistration}
        steps={psb.steps}
        units={units}
        feeItems={fees.items}
        brochureTotal={fees.brochureTotal}
        biayaPendaftaran={fees.biayaPendaftaran}
        syahriyahPerBulan={fees.syahriyahPerBulan}
      />
      <FaqSection items={faq} />
      <ClosingCTA
        eyebrow={siteBundle.closingCta.eyebrow}
        headline={siteBundle.closingCta.headline}
        description={siteBundle.closingCta.description}
        primaryLabel={siteBundle.closingCta.primaryCtaLabel}
        secondaryLabel={siteBundle.closingCta.secondaryCtaLabel}
        officialWaNumber={contacts.officialWhatsapp.waNumber}
        psbFormBaseUrl={psb.formUrl}
      />
    </main>
  );
}
