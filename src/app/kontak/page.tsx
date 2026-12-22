import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, MessageCircle, UserCheck } from "lucide-react";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SITE } from "@/data/site";
import { waLink } from "@/lib/links";
import {
  getContactsData,
  getPsbData,
  getSiteContent,
} from "@/lib/repositories/content";

export const metadata: Metadata = {
  title: "Kontak & Lokasi",
  description:
    "Nomor WhatsApp resmi panitia PSB, daftar narahubung, jam layanan offline, serta alamat dan peta lokasi Pondok Pesantren Tebuireng 4 Al-Ishlah.",
  alternates: {
    canonical: "/kontak",
  },
  openGraph: {
    title: `Kontak & Lokasi | ${SITE.name}`,
    description: `Hubungi panitia PSB ${SITE.name} melalui WhatsApp resmi atau kunjungi lokasi di ${SITE.address.full}.`,
    url: `${SITE.url}/kontak`,
    siteName: SITE.name,
    locale: "id_ID",
    type: "website",
  },
};

export default async function KontakPage() {
  const [contacts, psb, siteBundle] = await Promise.all([
    getContactsData(),
    getPsbData(),
    getSiteContent(),
  ]);

  const { site, closingCta } = siteBundle;
  const { officialWhatsapp, committeeContacts } = contacts;

  const kontakJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Kontak & Lokasi",
        item: `${site.url}/kontak`,
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(kontakJsonLd) }}
      />

      {/* 1. Header & Kartu WA Utama */}
      <Section surface="cream" compact className="pt-8 pb-12 md:pt-12 md:pb-16">
        <Container className="space-y-8">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary hover:underline">
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-ink">Kontak &amp; Lokasi</li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-6">
              <h1 className="font-heading text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.1] font-extrabold tracking-tight text-ink">
                Hubungi Panitia PSB
              </h1>
              <p className="max-w-prose text-base leading-relaxed text-muted md:text-lg">
                Ayah/Bunda dapat berkonsultasi mengenai pilihan jenjang, biaya,
                konfirmasi pembayaran pendaftaran, maupun janji kunjungan ke
                pondok melalui WhatsApp resmi panitia.
              </p>
            </div>

            <div className="lg:col-span-6">
              <Card className="border-primary/25 bg-surface p-6 md:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="primary-soft">WhatsApp Utama PSB</Badge>
                  <span className="text-xs font-medium text-muted">
                    Informasi &amp; Konsultasi PSB
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="font-heading text-2xl font-extrabold text-ink tabular-nums md:text-3xl">
                    {officialWhatsapp.phoneDisplay}
                  </p>
                  <p className="text-base text-muted">
                    {officialWhatsapp.name} &middot; {officialWhatsapp.role}
                  </p>
                </div>

                <ButtonLink
                  href={waLink(undefined, officialWhatsapp.waNumber)}
                  external
                  variant="whatsapp"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle
                    className="h-5 w-5 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Chat Panitia via WhatsApp</span>
                </ButtonLink>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. Daftar Panitia & Jam Layanan */}
      <Section surface="surface">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Narahubung Resmi"
            title="Daftar panitia penerimaan santri baru"
            description="Silakan hubungi salah satu narahubung resmi berikut sesuai kebutuhan informasi."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {committeeContacts.map((person) => (
              <Card
                key={`${person.name}-${person.phoneDisplay}`}
                className="flex flex-col justify-between gap-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-primary">
                    <UserCheck
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold uppercase tracking-wide">
                      {person.role}
                    </span>
                  </div>
                  <h2 className="font-heading text-lg font-bold text-ink">
                    {person.name}
                  </h2>
                  <p className="font-mono text-base font-semibold text-ink">
                    {person.phoneDisplay}
                  </p>
                </div>

                <ButtonLink
                  href={waLink(undefined, person.waNumber)}
                  external
                  variant="secondary"
                  size="sm"
                  className="w-full"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </ButtonLink>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* 3. Alamat, Jam Layanan & Peta */}
      <Section surface="cream">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Alamat & Layanan Offline"
            title="Lokasi Pondok Pesantren"
          />

          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <Card className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="font-heading text-base font-bold text-ink">
                      Alamat Pondok
                    </p>
                    <p className="text-sm leading-relaxed text-muted md:text-base">
                      {site.address.full}
                    </p>
                    <p className="text-sm text-muted">
                      Sekretariat: {psb.offlineRegistration.secretariat}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-line pt-4">
                  <Clock
                    className="mt-1 h-5 w-5 shrink-0 text-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="font-heading text-base font-bold text-ink">
                      Jam Layanan Pendaftaran Offline
                    </p>
                    <p className="text-sm text-ink md:text-base">
                      {psb.offlineRegistration.days},{" "}
                      {psb.offlineRegistration.hours}
                    </p>
                    <p className="text-sm text-muted">
                      Lokasi: {psb.offlineRegistration.location}
                    </p>
                    <p className="text-xs text-muted">
                      {psb.offlineRegistration.note}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={site.address.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>Buka Petunjuk Arah di Google Maps</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </Card>

            <Card className="overflow-hidden p-2 lg:col-span-7">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[calc(var(--radius-card)-0.375rem)] bg-primary-soft md:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[360px]">
                <iframe
                  title={`Peta lokasi ${site.name}`}
                  src={site.address.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      <ClosingCTA
        eyebrow={closingCta.eyebrow}
        headline={closingCta.headline}
        description={closingCta.description}
        primaryLabel={closingCta.primaryCtaLabel}
        secondaryLabel={closingCta.secondaryCtaLabel}
        officialWaNumber={officialWhatsapp.waNumber}
        psbFormBaseUrl={psb.formUrl}
      />
    </main>
  );
}
