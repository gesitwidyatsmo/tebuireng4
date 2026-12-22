import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Building2, CheckCircle2, Compass, Landmark, ShieldCheck } from "lucide-react";
import { GsapCountUp } from "@/components/motion/GsapSplitHeading";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { ArchFrame } from "@/components/shared/ArchFrame";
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
  title: "Profil Pondok",
  description:
    "Sejarah peresmian oleh Gus Sholah, sanad keilmuan Pesantren Tebuireng Jombang, legalitas Kemenag, dan fasilitas Pondok Pesantren Tebuireng 4 Al-Ishlah.",
  alternates: {
    canonical: "/profil",
  },
  openGraph: {
    title: `Profil Pondok | ${SITE.name}`,
    description: SITE.description,
    url: `${SITE.url}/profil`,
    siteName: SITE.name,
    locale: "id_ID",
    type: "website",
  },
};

export default async function ProfilPage() {
  const [siteBundle, units, contacts, psb] = await Promise.all([
    getSiteContent(),
    getUnitsData(),
    getContactsData(),
    getPsbData(),
  ]);

  const {
    site,
    foundingHistory,
    historyStats,
    visiMisi,
    whyUsItems,
    facilities,
    siteMedia,
  } = siteBundle;

  const profilJsonLd = {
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
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilJsonLd) }}
      />

      {/* 1. Sejarah & Peresmian */}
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
              <li className="font-medium text-ink">Profil Pondok</li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-7">
              <Badge variant="primary-soft">
                Cabang ke-4 Pesantren Tebuireng
              </Badge>
              <h1 className="font-heading text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.1] font-extrabold tracking-tight text-ink">
                {site.name}
              </h1>
              <p className="max-w-prose text-base leading-relaxed text-muted md:text-lg">
                Diresmikan pada{" "}
                <span className="font-semibold text-ink">
                  {formatTanggalID(site.establishedDate)}
                </span>{" "}
                oleh{" "}
                <span className="font-semibold text-ink">
                  {site.inauguratedBy}
                </span>
                , {site.name} hadir di {site.address.full} di bawah naungan{" "}
                {site.yayasan}.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <ButtonLink href="/psb" variant="primary">
                  Info PSB {psb.academicYear}
                </ButtonLink>
                <ButtonLink href="/kontak" variant="secondary">
                  Hubungi &amp; Lokasi Pondok
                </ButtonLink>
              </div>
            </div>

            <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
              <ArchFrame>
                <div className="aspect-[16/10] w-full overflow-hidden bg-primary-soft/40">
                  <Image
                    src={siteMedia.profileHero.src}
                    alt={siteMedia.profileHero.alt}
                    width={siteMedia.profileHero.width}
                    height={siteMedia.profileHero.height}
                    priority
                    fetchPriority="high"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </ArchFrame>
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. Sanad Tebuireng & Legalitas */}
      <Section surface="surface">
        <Container className="grid gap-6 md:grid-cols-2 md:gap-8">
          <Card className="space-y-4">
            <div className="flex items-center gap-2.5 text-primary">
              <Landmark className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              <h2 className="font-heading text-xl font-bold text-ink">
                Sanad Keilmuan Tebuireng
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted">
              Sebagai cabang ke-4 Pondok Pesantren Tebuireng Jombang, pola
              pendidikan di Al-Ishlah meneladani tradisi keilmuan{" "}
              <span className="font-semibold text-ink">
                KH. Hasyim Asy&apos;ari
              </span>
              : memadukan pengajian kitab kuning (sorogan, bandongan, syawir)
              dengan pembiasaan ibadah berjamaah dan agenda silaturahmi tahunan
              ke Tebuireng Pusat di Jombang.
            </p>
          </Card>

          <Card className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5 text-primary">
                <ShieldCheck
                  className="h-5 w-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h2 className="font-heading text-xl font-bold text-ink">
                  Legalitas Lembaga
                </h2>
              </div>
              <div className="flex shrink-0 items-center gap-2.5">
                <Image
                  src="/brand/tebuireng4.webp"
                  alt="Logo Pondok Pesantren Tebuireng 4 Al-Ishlah"
                  width={180}
                  height={243}
                  loading="lazy"
                  className="h-11 w-auto object-contain"
                />
                <Image
                  src="/brand/yayasan-al-ishlah.webp"
                  alt="Logo Yayasan Al-Ishlah Kuala Gading"
                  width={240}
                  height={248}
                  loading="lazy"
                  className="h-11 w-auto object-contain"
                />
              </div>
            </div>
            <dl className="space-y-3 text-sm md:text-base">
              <div>
                <dt className="font-semibold text-ink">Izin Operasional</dt>
                <dd className="text-muted">
                  {site.kemenagPermit} sejak{" "}
                  {formatTanggalID(site.kemenagPermitDate)}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">NSPP</dt>
                <dd className="font-mono font-semibold text-ink">{site.nspp}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Yayasan Penyelenggara</dt>
                <dd className="text-muted">{site.yayasan}</dd>
              </div>
            </dl>

            <div className="border-t border-line pt-2">
              <Link
                href="/profil/legalitas"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                <span>Lihat legalitas, NPSN &amp; akreditasi tiap unit</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </Card>
        </Container>
      </Section>

      {/* 3. Sejarah Berdirinya Pondok */}
      <Section id="sejarah" surface="cream">
        <Container className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            <SectionHeading
              eyebrow="Sejarah Berdirinya"
              title="Lahir dari gotong royong masyarakat Kuala Gading dan Tebuireng Pusat"
              description={foundingHistory.lead}
            />

            <div className="grid grid-cols-3 gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-4">
              <div>
                <p className="font-heading text-lg font-extrabold text-primary tabular-nums">
                  <GsapCountUp
                    value={historyStats.initialLandArea.value}
                    startFrom={0}
                    suffix={historyStats.initialLandArea.suffix}
                  />
                </p>
                <p className="text-xs text-muted">
                  {historyStats.initialLandArea.label}
                </p>
              </div>
              <div>
                <p className="font-heading text-lg font-extrabold text-primary tabular-nums">
                  <GsapCountUp
                    value={historyStats.pioneerStudents.value}
                    startFrom={0}
                  />
                </p>
                <p className="text-xs text-muted">
                  {historyStats.pioneerStudents.label}
                </p>
              </div>
              <div>
                <p className="font-heading text-lg font-extrabold text-primary tabular-nums">
                  <GsapCountUp
                    value={historyStats.establishedYear.value}
                    startFrom={1995}
                  />
                </p>
                <p className="text-xs text-muted">
                  {historyStats.establishedYear.label}
                </p>
              </div>
            </div>
          </div>

          <Card className="p-6 md:p-8 lg:col-span-7">
            <ol className="relative space-y-6 border-l-2 border-primary-soft pl-6">
              {foundingHistory.milestones.map((item) => (
                <li key={item.date} className="relative space-y-1.5">
                  <span
                    className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-surface"
                    aria-hidden="true"
                  />
                  <span className="inline-flex rounded-md bg-primary-soft/80 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    {item.date}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </Card>
        </Container>
      </Section>

      {/* 4. Visi, Misi & Tujuan */}
      <Section id="visi-misi" surface="surface">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Visi & Misi"
            title="Arah pendidikan Pondok Pesantren Tebuireng 4 Al-Ishlah"
          />

          <Card className="border-primary/25 bg-primary-soft/50 p-6 md:p-8">
            <div className="flex items-start gap-3">
              <Compass
                className="mt-1 h-6 w-6 shrink-0 text-primary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-widest text-primary uppercase">
                  Visi Pondok
                </p>
                <p className="font-heading text-xl leading-snug font-bold text-ink md:text-2xl">
                  &ldquo;{visiMisi.visi}&rdquo;
                </p>
              </div>
            </div>
          </Card>

          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <Card className="space-y-4 lg:col-span-7">
              <h3 className="font-heading text-lg font-bold text-ink md:text-xl">
                Misi Pondok
              </h3>
              <ol className="space-y-3 text-base leading-relaxed text-ink">
                {visiMisi.misi.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="text-muted">{item}</span>
                  </li>
                ))}
              </ol>
            </Card>

            <Card className="space-y-4 lg:col-span-5">
              <h3 className="font-heading text-lg font-bold text-ink md:text-xl">
                Maksud &amp; Tujuan
              </h3>
              <ul className="space-y-3 text-base leading-relaxed text-muted">
                {visiMisi.tujuan.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-primary"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Container>
      </Section>

      {/* 5. Pilar Pengasuhan & Unit */}
      <Section surface="cream">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Pilar Pendidikan"
            title="Prinsip pengasuhan dan pilihan jenjang"
            description="Profil lengkap dewan pengasuh serta daftar pembina unit akan ditambahkan pada pembaruan tahap berikutnya."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {whyUsItems.map((item, idx) => (
              <Card key={item.title} delayIndex={idx} className="space-y-2">
                <h3 className="font-heading text-lg font-bold text-ink">
                  {item.title}
                </h3>
                <p className="text-base leading-relaxed text-muted">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {units.map((unit) => (
              <Link
                key={unit.slug}
                href={`/jenjang/${unit.slug}`}
                className="rounded-[var(--radius-card)] border border-line bg-surface p-5 transition-colors hover:border-primary/40 hover:bg-primary-soft/30"
              >
                <p className="font-heading text-lg font-bold text-primary">
                  {unit.shortName}
                </p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {unit.levelLabel}
                </p>
                <p className="mt-2 text-sm text-muted">{unit.tagline}</p>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. Fasilitas Pondok */}
      <Section surface="surface">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Sarana & Prasarana"
            title="Fasilitas pendukung keseharian santri"
            description="Lingkungan asrama dirancang untuk mendukung belajar, beribadah, berolahraga, dan istirahat dengan tenang."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((facility, idx) => (
              <Card
                key={facility}
                delayIndex={idx}
                className="flex items-center gap-3 p-5"
              >
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-primary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-medium text-ink">{facility}</span>
              </Card>
            ))}
          </div>

          <div className="flex items-center gap-2 text-sm text-muted">
            <Building2 className="h-4 w-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <span>
              Kunjungan ke lokasi dapat dilakukan pada layanan offline{" "}
              <Link href="/kontak" className="font-semibold text-primary hover:underline">
                (lihat jam layanan &amp; peta lokasi)
              </Link>
              .
            </span>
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
