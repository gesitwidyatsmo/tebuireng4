import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileCheck2, Landmark, ShieldCheck } from "lucide-react";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SITE } from "@/data/site";
import { formatTanggalID } from "@/lib/ppdb";
import {
  getContactsData,
  getPsbData,
  getSiteContent,
  getUnitsData,
} from "@/lib/repositories/content";

export const metadata: Metadata = {
  title: "Legalitas Lembaga",
  description:
    "Izin operasional Kementerian Agama, NSPP 510314020009, SK pendirian, NPSN, dan status akreditasi unit SMPIT, SMAIT, serta Salaf di Pondok Pesantren Tebuireng 4 Al-Ishlah.",
  alternates: {
    canonical: "/profil/legalitas",
  },
  openGraph: {
    title: `Legalitas Lembaga | ${SITE.name}`,
    description:
      "Informasi perizinan resmi pondok pesantren dan satuan pendidikan di Pondok Pesantren Tebuireng 4 Al-Ishlah.",
    url: `${SITE.url}/profil/legalitas`,
    siteName: SITE.name,
    locale: "id_ID",
    type: "website",
  },
};

export default async function LegalitasPage() {
  const [siteBundle, units, contacts, psb] = await Promise.all([
    getSiteContent(),
    getUnitsData(),
    getContactsData(),
    getPsbData(),
  ]);
  const { site } = siteBundle;

  const legalitasJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Profil Pondok",
        item: `${site.url}/profil`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Legalitas Lembaga",
        item: `${site.url}/profil/legalitas`,
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(legalitasJsonLd) }}
      />

      {/* 1. Header */}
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
              <li>
                <Link
                  href="/profil"
                  className="hover:text-primary hover:underline"
                >
                  Profil Pondok
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-ink">Legalitas Lembaga</li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-4">
            <Badge variant="primary-soft">Transparansi Kelembagaan</Badge>
            <h1 className="font-heading text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.1] font-extrabold tracking-tight text-ink">
              Legalitas Pondok &amp; Satuan Pendidikan
            </h1>
            <p className="text-base leading-relaxed text-muted md:text-lg">
              Seluruh penyelenggaraan pendidikan di {site.name} bernaung di
              bawah {site.yayasan} serta memiliki izin resmi dari Kementerian
              Agama dan Dinas Pendidikan terkait.
            </p>
          </div>
        </Container>
      </Section>

      {/* 2. Legalitas Pondok Pesantren */}
      <Section surface="surface">
        <Container className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Card className="space-y-6 p-6 md:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary">
                  <ShieldCheck
                    className="h-5 w-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold tracking-widest uppercase">
                    Izin Operasional Pesantren
                  </span>
                </div>
                <h2 className="font-heading text-2xl font-bold text-ink">
                  {site.name}
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <Image
                  src="/brand/tebuireng4.webp"
                  alt="Logo Pondok Pesantren Tebuireng 4 Al-Ishlah"
                  width={180}
                  height={243}
                  loading="lazy"
                  className="h-12 w-auto object-contain"
                />
                <Image
                  src="/brand/yayasan-al-ishlah.webp"
                  alt="Logo Yayasan Al-Ishlah Kuala Gading"
                  width={240}
                  height={248}
                  loading="lazy"
                  className="h-12 w-auto object-contain"
                />
              </div>
            </div>

            <dl className="grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold tracking-wider text-muted uppercase">
                  Yayasan Penyelenggara
                </dt>
                <dd className="mt-1 font-medium text-ink">{site.yayasan}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wider text-muted uppercase">
                  NSPP (Nomor Statistik Pondok Pesantren)
                </dt>
                <dd className="mt-1 font-mono text-lg font-bold text-primary">
                  {site.nspp}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wider text-muted uppercase">
                  Izin Operasional Kemenag
                </dt>
                <dd className="mt-1 font-medium text-ink">
                  {site.kemenagPermit} (sejak{" "}
                  {formatTanggalID(site.kemenagPermitDate)})
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wider text-muted uppercase">
                  Peresmian Cabang ke-4
                </dt>
                <dd className="mt-1 font-medium text-ink">
                  {formatTanggalID(site.establishedDate)} oleh{" "}
                  {site.inauguratedBy}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold tracking-wider text-muted uppercase">
                  Alamat Lembaga
                </dt>
                <dd className="mt-1 text-muted">{site.address.full}</dd>
              </div>
            </dl>
          </Card>

          <Card className="flex flex-col justify-between gap-6 border-primary/20 bg-primary-soft/45 p-6 md:p-8 lg:col-span-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary">
                <Landmark
                  className="h-5 w-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h2 className="font-heading text-lg font-bold text-ink">
                  Sanad Kelembagaan
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-muted md:text-base">
                {site.name} berdiri melalui kerja sama Yayasan Hasyim Asy&apos;ari
                (Pesantren Tebuireng Jombang) dan {site.yayasan} sebagai cabang
                ke-4 Pesantren Tebuireng.
              </p>
            </div>

            <ButtonLink href="/profil" variant="secondary" className="w-full">
              <span>Lihat Sejarah &amp; Visi-Misi</span>
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </ButtonLink>
          </Card>
        </Container>
      </Section>

      {/* 3. Legalitas Per Satuan Pendidikan */}
      <Section surface="cream">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Satuan Pendidikan"
            title="SK Pendirian, NPSN, dan Akreditasi tiap unit"
            description="Rincian status perizinan untuk jenjang pendidikan formal (SMPIT & SMAIT) serta program kepesantrenan Salaf."
          />

          <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
            {units.map((unit, idx) => (
              <Card
                key={unit.slug}
                delayIndex={idx}
                className="flex flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-3 border-b border-line pb-4">
                    <div className="space-y-1">
                      <Badge variant="primary-soft">{unit.levelLabel}</Badge>
                      <h3 className="font-heading text-xl font-bold text-ink">
                        {unit.name}
                      </h3>
                    </div>
                    <Image
                      src={unit.logo.src}
                      alt={unit.logo.alt}
                      width={unit.logo.width}
                      height={unit.logo.height}
                      loading="lazy"
                      className="h-12 w-auto shrink-0 object-contain"
                    />
                  </div>

                  {unit.legalitas.sk ||
                  unit.legalitas.npsn ||
                  unit.legalitas.accreditation ? (
                    <dl className="space-y-4 text-sm">
                      {unit.legalitas.sk && (
                        <div>
                          <dt className="font-semibold text-ink">
                            SK Pendirian / Operasional
                          </dt>
                          <dd className="mt-0.5 text-muted">
                            {unit.legalitas.sk}
                          </dd>
                        </div>
                      )}

                      {unit.legalitas.dpmptsp && (
                        <div>
                          <dt className="font-semibold text-ink">
                            Persetujuan DPMPTSP
                          </dt>
                          <dd className="mt-0.5 text-muted">
                            {unit.legalitas.dpmptsp}
                          </dd>
                        </div>
                      )}

                      {unit.legalitas.npsn && (
                        <div>
                          <dt className="font-semibold text-ink">NPSN</dt>
                          <dd className="mt-0.5 font-mono font-semibold text-ink">
                            {unit.legalitas.npsn.value}
                            {!unit.legalitas.npsn.verified &&
                              unit.legalitas.npsn.note && (
                                <span className="mt-1 block font-sans text-xs font-normal text-muted">
                                  Catatan: {unit.legalitas.npsn.note}
                                </span>
                              )}
                          </dd>
                        </div>
                      )}

                      {unit.legalitas.accreditation && (
                        <div>
                          <dt className="font-semibold text-ink">
                            Status Akreditasi
                          </dt>
                          <dd className="mt-0.5 font-medium text-ink">
                            {unit.legalitas.accreditation.value}
                            {!unit.legalitas.accreditation.verified &&
                              unit.legalitas.accreditation.note && (
                                <span className="mt-1 block text-xs font-normal text-muted">
                                  Catatan: {unit.legalitas.accreditation.note}
                                </span>
                              )}
                          </dd>
                        </div>
                      )}
                    </dl>
                  ) : (
                    <div className="flex items-start gap-2.5 rounded-[var(--radius-control)] border border-line bg-cream/70 p-4 text-sm text-muted">
                      <FileCheck2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <p>
                        Program Salaf merupakan pendidikan kepesantrenan non-formal
                        yang bernaung di bawah izin operasional Pondok Pesantren
                        (NSPP {site.nspp}).
                      </p>
                    </div>
                  )}
                </div>

                <ButtonLink
                  href={`/jenjang/${unit.slug}`}
                  variant="secondary"
                  className="w-full"
                >
                  <span>Detail Unit {unit.shortName}</span>
                  <ArrowRight
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </ButtonLink>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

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
