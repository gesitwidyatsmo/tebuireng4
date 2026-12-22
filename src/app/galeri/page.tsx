import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { GalleryLightboxGrid } from "@/components/shared/GalleryLightboxGrid";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SITE } from "@/data/site";
import {
  getContactsData,
  getPsbData,
  getSiteContent,
  getVisibleGalleryItems,
} from "@/lib/repositories/content";

export const metadata: Metadata = {
  title: "Galeri Pondok",
  description:
    "Galeri foto lingkungan, gedung belajar, dan keseharian santri Pondok Pesantren Tebuireng 4 Al-Ishlah, Kuala Gading, Indragiri Hulu, Riau.",
  alternates: {
    canonical: "/galeri",
  },
  openGraph: {
    title: `Galeri Pondok | ${SITE.name}`,
    description:
      "Dokumentasi suasana belajar, sarana pondok, dan aktivitas kepesantrenan di Pondok Pesantren Tebuireng 4 Al-Ishlah.",
    url: `${SITE.url}/galeri`,
    siteName: SITE.name,
    locale: "id_ID",
    type: "website",
  },
};

export default async function GaleriPage() {
  const [galleryItems, siteBundle, contacts, psb] = await Promise.all([
    getVisibleGalleryItems(),
    getSiteContent(),
    getContactsData(),
    getPsbData(),
  ]);

  const { site, closingCta } = siteBundle;

  const galeriJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Galeri Pondok",
        item: `${site.url}/galeri`,
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galeriJsonLd) }}
      />

      <Section surface="cream" compact className="pt-8 pb-12 md:pt-12 md:pb-16">
        <Container className="space-y-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary hover:underline">
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-ink">Galeri Pondok</li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-4">
            <Badge variant="primary-soft">Dokumentasi Visual</Badge>
            <h1 className="font-heading text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.1] font-extrabold tracking-tight text-ink">
              Galeri Lingkungan &amp; Kegiatan Santri
            </h1>
            <p className="text-base leading-relaxed text-muted md:text-lg">
              Kumpulan dokumentasi suasana belajar, gedung kelas, dan aktivitas
              kepesantrenan di {site.name}. Ketuk foto mana saja untuk melihat
              tampilan penuh.
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="surface">
        <Container className="space-y-10">
          <GalleryLightboxGrid items={galleryItems} enableFilter />

          <div className="flex items-start gap-3 rounded-[var(--radius-card)] border border-primary/20 bg-primary-soft/45 p-5 text-sm leading-relaxed text-ink">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-primary"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <p>
              Sebagian foto saat ini masih menggunakan dokumentasi utama pondok
              yang tersedia. Foto fasilitas asrama, masjid, perpustakaan, dan
              kegiatan santri lainnya akan terus diperbarui melalui panel admin.
            </p>
          </div>
        </Container>
      </Section>

      <ClosingCTA
        eyebrow={closingCta.eyebrow}
        headline={closingCta.headline}
        description={closingCta.description}
        primaryLabel={closingCta.primaryCtaLabel}
        secondaryLabel={closingCta.secondaryCtaLabel}
        officialWaNumber={contacts.officialWhatsapp.waNumber}
        psbFormBaseUrl={psb.formUrl}
      />
    </main>
  );
}
