import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { KabarFilterList } from "@/components/shared/KabarFilterList";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SITE } from "@/data/site";
import {
  getContactsData,
  getPsbData,
  getPublishedKabarPosts,
  getSiteContent,
} from "@/lib/repositories/content";

export const metadata: Metadata = {
  title: "Kabar & Pengumuman",
  description:
    "Kabar, pengumuman resmi PSB, catatan sejarah, dan agenda kegiatan Pondok Pesantren Tebuireng 4 Al-Ishlah, Indragiri Hulu, Riau.",
  alternates: {
    canonical: "/kabar",
  },
  openGraph: {
    title: `Kabar & Pengumuman | ${SITE.name}`,
    description:
      "Pengumuman resmi, berita kelembagaan, dan agenda kegiatan Pondok Pesantren Tebuireng 4 Al-Ishlah.",
    url: `${SITE.url}/kabar`,
    siteName: SITE.name,
    locale: "id_ID",
    type: "website",
  },
};

export default async function KabarPage() {
  const [posts, siteBundle, contacts, psb] = await Promise.all([
    getPublishedKabarPosts(),
    getSiteContent(),
    getContactsData(),
    getPsbData(),
  ]);

  const { site, closingCta } = siteBundle;

  const kabarJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Kabar & Pengumuman",
        item: `${site.url}/kabar`,
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(kabarJsonLd) }}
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
              <li className="font-medium text-ink">Kabar &amp; Pengumuman</li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-4">
            <Badge variant="primary-soft">Informasi Lembaga</Badge>
            <h1 className="font-heading text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.1] font-extrabold tracking-tight text-ink">
              Kabar, Pengumuman &amp; Agenda Pondok
            </h1>
            <p className="text-base leading-relaxed text-muted md:text-lg">
              Pusat pengumuman resmi, informasi kegiatan pesantren, serta arsip
              kelembagaan {site.name}.
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="surface">
        <Container className="space-y-10">
          <KabarFilterList items={posts} />

          <div className="flex items-start gap-3 rounded-[var(--radius-card)] border border-primary/20 bg-primary-soft/45 p-5 text-sm leading-relaxed text-ink">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-primary"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <p>
              Pembaruan berita kegiatan terbaru, dokumentasi foto, serta catatan
              prestasi santri dikelola langsung oleh tim humas pondok melalui
              panel admin.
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
