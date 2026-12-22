import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  Info,
  MessageCircle,
} from "lucide-react";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { ArchFrame } from "@/components/shared/ArchFrame";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { FeeCard } from "@/components/shared/FeeCard";
import { SantriCutout } from "@/components/shared/SantriCutout";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { WA_TEMPLATES } from "@/data/contacts";
import { UNITS } from "@/data/units";
import { waUnitLink } from "@/lib/links";
import {
  getContactsData,
  getFaqData,
  getFeesData,
  getPsbData,
  getSiteContent,
  getUnitDataBySlug,
  getUnitsData,
} from "@/lib/repositories/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return UNITS.map((unit) => ({ unit: unit.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ unit: string }>;
}): Promise<Metadata> {
  const { unit: slug } = await params;
  const [unit, siteBundle] = await Promise.all([
    getUnitDataBySlug(slug),
    getSiteContent(),
  ]);
  if (!unit) return {};

  return {
    title: `${unit.shortName} — ${unit.levelLabel}`,
    description: `${unit.name} di Kuala Gading, Indragiri Hulu, Riau. ${unit.tagline}`,
    alternates: {
      canonical: `/jenjang/${unit.slug}`,
    },
    openGraph: {
      title: `${unit.name} | ${siteBundle.site.name}`,
      description: unit.summary,
      url: `${siteBundle.site.url}/jenjang/${unit.slug}`,
      siteName: siteBundle.site.name,
      locale: "id_ID",
      type: "website",
    },
  };
}

export default async function UnitDetailPage({
  params,
}: {
  params: Promise<{ unit: string }>;
}) {
  const { unit: slug } = await params;
  const [unit, allUnits, psb, fees, contacts, faq, siteBundle] =
    await Promise.all([
      getUnitDataBySlug(slug),
      getUnitsData(),
      getPsbData(),
      getFeesData(),
      getContactsData(),
      getFaqData(),
      getSiteContent(),
    ]);

  if (!unit) {
    notFound();
  }

  const otherUnits = allUnits.filter((item) => item.slug !== unit.slug);
  const topRequirements = psb.requirements
    .filter((item) => item.category === "dokumen")
    .slice(0, 5);
  const officialWaNumber = contacts.officialWhatsapp.waNumber;

  const unitJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: siteBundle.site.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: unit.shortName,
            item: `${siteBundle.site.url}/jenjang/${unit.slug}`,
          },
        ],
      },
      {
        "@type": unit.slug === "salaf" ? "EducationalOrganization" : "School",
        name: unit.name,
        description: unit.summary,
        url: `${siteBundle.site.url}/jenjang/${unit.slug}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteBundle.site.address.street,
          addressLocality: siteBundle.site.address.district,
          addressRegion: `${siteBundle.site.address.regency}, ${siteBundle.site.address.province}`,
          addressCountry: "ID",
        },
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(unitJsonLd) }}
      />

      {/* 1. Hero Unit */}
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
              <li className="font-medium text-ink">Jenjang {unit.shortName}</li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <Image
                  src={unit.logo.src}
                  alt={unit.logo.alt}
                  width={unit.logo.width}
                  height={unit.logo.height}
                  className="h-14 w-auto shrink-0 object-contain"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary-soft">{unit.levelLabel}</Badge>
                  <Badge variant="neutral">{unit.targetAudience}</Badge>
                </div>
              </div>

              <h1 className="font-heading text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.1] font-extrabold tracking-tight text-ink">
                {unit.name}
              </h1>

              <p className="max-w-prose text-base leading-relaxed text-muted md:text-lg">
                {unit.tagline}
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <ButtonLink href="/psb" variant="primary">
                  Daftar {unit.shortName}
                </ButtonLink>
                <ButtonLink
                  href={waUnitLink(unit.shortName, officialWaNumber)}
                  external
                  variant="whatsapp"
                >
                  <MessageCircle
                    className="h-5 w-5 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Tanya Panitia {unit.shortName}</span>
                </ButtonLink>
              </div>
            </div>

            <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
              <ArchFrame>
                {unit.heroImage.isCutout ? (
                  <SantriCutout
                    src={unit.heroImage.src}
                    width={unit.heroImage.width}
                    height={unit.heroImage.height}
                    alt={unit.heroImage.alt}
                    aspectClass="aspect-[4/3]"
                    priority
                  />
                ) : (
                  <div className="aspect-[4/3] w-full overflow-hidden bg-primary-soft/40">
                    <Image
                      src={unit.heroImage.src}
                      alt={unit.heroImage.alt}
                      width={unit.heroImage.width}
                      height={unit.heroImage.height}
                      priority
                      fetchPriority="high"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                )}
              </ArchFrame>
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. Untuk Siapa & Fokus Program */}
      <Section surface="surface">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Profil Jenjang"
            title={`Untuk siapa program ${unit.shortName}?`}
            description={unit.summary}
          />

          <div className="grid gap-4 md:grid-cols-3 md:gap-6">
            {unit.focus.map((point, idx) => (
              <Card
                key={point}
                delayIndex={idx}
                className="flex items-start gap-3"
              >
                <Check
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <p className="text-base leading-relaxed text-ink">{point}</p>
              </Card>
            ))}
          </div>

          {unit.specialNote && (
            <div className="flex items-start gap-3 rounded-[var(--radius-card)] border border-accent/40 bg-accent-soft p-5 text-base leading-relaxed text-ink">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p>{unit.specialNote}</p>
            </div>
          )}
        </Container>
      </Section>

      {/* 3. Kurikulum Formal & Diniyah */}
      <Section surface="cream">
        <Container className="space-y-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Kurikulum"
              title="Keterpaduan pelajaran dan pembiasaan ibadah"
              description={`${siteBundle.madrasahDiniyah.summary} Materi inti meliputi ${siteBundle.madrasahDiniyah.subjects.join(", ")}.`}
            />
            <ButtonLink
              href="/#jadwal-kegiatan"
              variant="ghost"
              className="shrink-0 self-start md:self-end"
            >
              <span>Lihat jadwal harian santri</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            <Card className="space-y-3">
              <div className="flex items-center gap-2.5 text-primary">
                <GraduationCap
                  className="h-5 w-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h3 className="font-heading text-lg font-bold text-ink">
                  {unit.slug === "salaf"
                    ? "Fokus Kepesantrenan Pagi"
                    : "Sekolah Formal"}
                </h3>
              </div>
              <p className="text-base leading-relaxed text-muted">
                {unit.curriculum.formal}
              </p>
            </Card>

            <Card className="space-y-3">
              <div className="flex items-center gap-2.5 text-primary">
                <BookOpen
                  className="h-5 w-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h3 className="font-heading text-lg font-bold text-ink">
                  Madrasah Diniyah &amp; Pengajian
                </h3>
              </div>
              <p className="text-base leading-relaxed text-muted">
                {unit.curriculum.diniyah}
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* 4. Biaya Unit Ini */}
      <Section surface="surface">
        <Container className="grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <SectionHeading
              eyebrow="Rincian Biaya"
              title={`Biaya pendidikan ${unit.shortName}`}
              description="Rincian biaya daftar ulang dan syahriyah bulanan."
            />
            <p className="text-sm leading-relaxed text-muted">
              {fees.syahriyahNote} Pembayaran daftar ulang dilakukan lunas sesuai
              ketentuan resmi PSB {psb.academicYear}.
            </p>
            <ButtonLink href="/psb#biaya" variant="secondary">
              Bandingkan Biaya Semua Jenjang
            </ButtonLink>
          </div>

          <div className="lg:col-span-7">
            <FeeCard
              unit={unit}
              defaultOpen
              feeItems={fees.items}
              brochureTotal={fees.brochureTotal}
              syahriyahPerBulan={fees.syahriyahPerBulan}
            />
          </div>
        </Container>
      </Section>

      {/* 5. Legalitas & Syarat Singkat */}
      <Section surface="cream">
        <Container className="grid gap-6 md:grid-cols-2 md:gap-8">
          <Card className="space-y-4">
            <div className="flex items-center gap-2.5 text-primary">
              <FileCheck2
                className="h-5 w-5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <h2 className="font-heading text-xl font-bold text-ink">
                Legalitas &amp; Izin Operasional
              </h2>
            </div>

            <dl className="space-y-3 text-sm md:text-base">
              <div>
                <dt className="font-semibold text-ink">Izin Pesantren</dt>
                <dd className="text-muted">
                  {siteBundle.site.kemenagPermit} · NSPP {siteBundle.site.nspp}
                </dd>
              </div>
              {unit.legalitas.sk && (
                <div>
                  <dt className="font-semibold text-ink">SK Operasional Unit</dt>
                  <dd className="text-muted">{unit.legalitas.sk}</dd>
                </div>
              )}
              {unit.legalitas.dpmptsp && (
                <div>
                  <dt className="font-semibold text-ink">Persetujuan Provinsi</dt>
                  <dd className="text-muted">{unit.legalitas.dpmptsp}</dd>
                </div>
              )}
              {unit.legalitas.npsn && (
                <div>
                  <dt className="font-semibold text-ink">NPSN</dt>
                  <dd className="text-muted">
                    {unit.legalitas.npsn.verified
                      ? unit.legalitas.npsn.value
                      : `${unit.legalitas.npsn.value} (${unit.legalitas.npsn.note})`}
                  </dd>
                </div>
              )}
              {unit.legalitas.accreditation && (
                <div>
                  <dt className="font-semibold text-ink">Akreditasi</dt>
                  <dd className="text-muted">
                    {unit.legalitas.accreditation.verified
                      ? unit.legalitas.accreditation.value
                      : `${unit.legalitas.accreditation.value} (${unit.legalitas.accreditation.note})`}
                  </dd>
                </div>
              )}
              {unit.slug === "salaf" && (
                <div>
                  <dt className="font-semibold text-ink">Status Program</dt>
                  <dd className="text-muted">
                    Pendidikan pesantren salafiyah di bawah naungan{" "}
                    {siteBundle.site.name} (NSPP {siteBundle.site.nspp}).
                  </dd>
                </div>
              )}
            </dl>
          </Card>

          <Card className="flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <h2 className="font-heading text-xl font-bold text-ink">
                Ringkasan Syarat Pendaftaran
              </h2>
              <ul className="space-y-2.5 text-sm md:text-base">
                {topRequirements.map((item) => (
                  <li key={item.label} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="text-ink">{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ButtonLink href="/psb#syarat" variant="secondary" className="self-start">
              Lihat Checklist Berkas Lengkap
            </ButtonLink>
          </Card>
        </Container>
      </Section>

      {/* 6. FAQ & Jenjang Lainnya */}
      <Section surface="surface">
        <Container className="space-y-12">
          <div className="space-y-8">
            <SectionHeading
              eyebrow="Tanya Jawab"
              title="Informasi umum pendaftaran"
            />
            <FAQAccordion scope="umum" items={faq} />
          </div>

          <div className="space-y-4 border-t border-line pt-10">
            <h2 className="font-heading text-xl font-bold text-ink">
              Lihat jenjang pendidikan lainnya
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {otherUnits.map((other) => (
                <Link
                  key={other.slug}
                  href={`/jenjang/${other.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-[var(--radius-card)] border border-line bg-cream p-5 transition-colors hover:border-primary/40 hover:bg-primary-soft/40"
                >
                  <div>
                    <p className="font-heading text-lg font-bold text-ink group-hover:text-primary">
                      {other.shortName}
                    </p>
                    <p className="text-sm text-muted">{other.levelLabel}</p>
                  </div>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <ClosingCTA
        eyebrow={siteBundle.closingCta.eyebrow}
        headline={`Siap Daftarkan Ananda ke ${unit.shortName}?`}
        description="Lihat jadwal gelombang dan persyaratan lengkap di halaman PSB, atau konsultasikan langsung bersama panitia."
        primaryLabel={siteBundle.closingCta.primaryCtaLabel}
        secondaryLabel={siteBundle.closingCta.secondaryCtaLabel}
        waMessage={WA_TEMPLATES.byUnit(unit.shortName)}
        officialWaNumber={officialWaNumber}
        psbFormBaseUrl={psb.formUrl}
      />
    </main>
  );
}
