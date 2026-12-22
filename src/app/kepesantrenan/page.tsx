import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  Calendar,
  CheckCircle2,
  Clock,
  HeartHandshake,
  MoonStar,
  Repeat,
} from "lucide-react";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { ArchFrame } from "@/components/shared/ArchFrame";
import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { SantriCutout } from "@/components/shared/SantriCutout";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import type { TraditionIconName } from "@/data/schedule";
import { SITE } from "@/data/site";
import {
  getContactsData,
  getPsbData,
  getScheduleData,
  getSiteContent,
} from "@/lib/repositories/content";

export const metadata: Metadata = {
  title: "Kepesantrenan",
  description:
    "Kehidupan santri 24 jam di Pondok Pesantren Tebuireng 4 Al-Ishlah: jadwal harian, Madrasah Diniyah wajib, sorogan Al-Qur'an, bandongan, dan kegiatan asrama.",
  alternates: {
    canonical: "/kepesantrenan",
  },
  openGraph: {
    title: `Kepesantrenan | ${SITE.name}`,
    description:
      "Rutinitas harian, Madrasah Diniyah, tradisi keilmuan Tebuireng, serta pembinaan asrama santri.",
    url: `${SITE.url}/kepesantrenan`,
    siteName: SITE.name,
    locale: "id_ID",
    type: "website",
  },
};

const TRADISI_ICON_MAP: Record<TraditionIconName, typeof BookOpen> = {
  "book-open": BookOpen,
  "moon-star": MoonStar,
  clock: Clock,
  "heart-handshake": HeartHandshake,
};

export default async function KepesantrenanPage() {
  const [siteBundle, schedule, contacts, psb] = await Promise.all([
    getSiteContent(),
    getScheduleData(),
    getContactsData(),
    getPsbData(),
  ]);

  const { site, madrasahDiniyah, tradisiItems, facilities, siteMedia } =
    siteBundle;

  const kepesantrenanJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Kepesantrenan",
        item: `${site.url}/kepesantrenan`,
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(kepesantrenanJsonLd),
        }}
      />

      {/* 1. Header Kepesantrenan */}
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
              <li className="font-medium text-ink">Kepesantrenan</li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-7">
              <Badge variant="primary-soft">Kehidupan &amp; Budaya Santri</Badge>
              <h1 className="font-heading text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.1] font-extrabold tracking-tight text-ink">
                Pendidikan 24 jam dalam tradisi Tebuireng
              </h1>
              <p className="max-w-prose text-base leading-relaxed text-muted md:text-lg">
                Di {site.name}, pembinaan santri berjalan sepanjang hari —
                memadukan kelas formal pagi, Madrasah Diniyah sore, kajian
                kitab kuning, dan pembiasaan akhlak di lingkungan asrama.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <ButtonLink href="#jadwal" variant="primary">
                  Lihat Jadwal Lengkap
                </ButtonLink>
                <ButtonLink href="/profil" variant="secondary">
                  Kenali Profil Pondok
                </ButtonLink>
              </div>
            </div>

            <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
              <ArchFrame>
                <div className="aspect-[16/10] w-full overflow-hidden bg-primary-soft/40">
                  <Image
                    src={siteMedia.kepesantrenanHero.src}
                    alt={siteMedia.kepesantrenanHero.alt}
                    width={siteMedia.kepesantrenanHero.width}
                    height={siteMedia.kepesantrenanHero.height}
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

      {/* 2. Madrasah Diniyah & Tradisi Keilmuan */}
      <Section surface="surface">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Pilar Kepesantrenan"
            title="Madrasah Diniyah wajib dan tradisi belajar pesantren"
            description="Setiap santri dari jenjang SMPIT, SMAIT, maupun Salaf dibimbing dengan metode keilmuan khas Pesantren Tebuireng."
          />

          <Card className="border-primary/25 bg-primary-soft/50 p-6 md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex items-start gap-3">
                <BookOpenCheck
                  className="mt-1 h-6 w-6 shrink-0 text-primary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div className="space-y-2">
                  <p className="text-xs font-semibold tracking-widest text-primary uppercase">
                    Program Wajib Seluruh Santri
                  </p>
                  <h2 className="font-heading text-xl font-bold text-ink md:text-2xl">
                    {madrasahDiniyah.name} (16.00–18.15 WIB)
                  </h2>
                  <p className="max-w-prose text-base leading-relaxed text-muted">
                    {madrasahDiniyah.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 md:max-w-xs md:justify-end">
                {madrasahDiniyah.subjects.map((subject) => (
                  <Badge key={subject} variant="primary-soft">
                    {subject}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>

          <div className="grid gap-5 md:grid-cols-2 md:gap-8">
            {tradisiItems.map((item, idx) => {
              const Icon = TRADISI_ICON_MAP[item.iconName];
              return (
                <Card
                  key={item.title}
                  delayIndex={idx}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-primary-soft text-primary">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-heading text-lg font-bold text-ink md:text-xl">
                      {item.title}
                    </h3>
                    <p className="text-base leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 3. Jadwal Lengkap Harian, Mingguan & Tahunan */}
      <Section id="jadwal" surface="cream">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Ritme Santri"
            title="Jadwal harian, mingguan, dan agenda tahunan"
            description="Keseimbangan waktu belajar, ibadah, istirahat, dan kegiatan kebersamaan yang teratur dari subuh hingga malam."
          />

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <Card className="p-6 md:p-8 lg:col-span-7">
              <div className="mb-5 flex items-center gap-2.5 text-primary">
                <Clock className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold text-ink">
                  Jadwal Harian Santri (WIB)
                </h2>
              </div>

              <ol className="divide-y divide-line">
                {schedule.daily.map((item) => (
                  <li
                    key={item.time}
                    className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-5"
                  >
                    <span className="w-32 shrink-0 font-mono text-sm font-semibold text-primary tabular-nums">
                      {item.time}
                    </span>
                    <span className="text-sm leading-relaxed text-ink md:text-base">
                      {item.activity}
                    </span>
                  </li>
                ))}
              </ol>
            </Card>

            <div className="space-y-6 lg:col-span-5">
              <Card className="space-y-4">
                <div className="flex items-center gap-2.5 text-primary">
                  <Repeat className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  <h2 className="font-heading text-xl font-bold text-ink">
                    Kegiatan Mingguan &amp; Bulanan
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm leading-relaxed text-ink md:text-base">
                  {schedule.weekly.map((activity) => (
                    <li key={activity} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-primary"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="space-y-4">
                <div className="flex items-center gap-2.5 text-primary">
                  <Calendar className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  <h2 className="font-heading text-xl font-bold text-ink">
                    Agenda Tahunan Pondok
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm leading-relaxed text-ink md:text-base">
                  {schedule.annual.map((activity) => (
                    <li key={activity} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-primary"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. Program Kegiatan & Asrama */}
      <Section surface="surface">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Program & Asrama"
            title="Kegiatan pengembangan diri dan fasilitas keseharian"
            description="Mendukung tumbuhnya kemandirian, kesehatan, serta minat bakat santri di lingkungan pondok."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {schedule.programs.map((program, idx) => (
              <Card
                key={program.title}
                interactive
                delayIndex={idx}
                className="flex flex-col gap-4 overflow-hidden p-0"
              >
                {program.image ? (
                  program.image.isCutout ? (
                    <SantriCutout
                      src={program.image.src}
                      width={program.image.width}
                      height={program.image.height}
                      alt={program.image.alt}
                      aspectClass="aspect-[4/3]"
                    />
                  ) : (
                    <div className="aspect-[4/3] w-full overflow-hidden bg-primary-soft/40">
                      <Image
                        src={program.image.src}
                        alt={program.image.alt}
                        width={program.image.width}
                        height={program.image.height}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out md:group-hover:scale-[1.04]"
                      />
                    </div>
                  )
                ) : (
                  <PlaceholderImage
                    label={`Foto kegiatan ${program.title}`}
                    aspectClass="aspect-[4/3]"
                  />
                )}
                <div className="flex flex-1 flex-col gap-2.5 p-6 pt-2">
                  <div>
                    <Badge variant="primary-soft">{program.category}</Badge>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-ink md:text-xl">
                    {program.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted md:text-base">
                    {program.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          <Card className="space-y-5 bg-cream/70 p-6 md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="space-y-1">
                <h2 className="font-heading text-xl font-bold text-ink">
                  Fasilitas Asrama &amp; Ketentuan Barang Bawaan
                </h2>
                <p className="max-w-prose text-sm text-muted md:text-base">
                  Santri tidak diperbolehkan membawa HP maupun alat elektronik
                  lainnya ke asrama. Daftar perlengkapan wajib Putra/Putri dan
                  barang terlarang tersedia lengkap pada panduan PSB, sementara
                  rincian jadwal kunjungan dan ekstrakurikuler dapat
                  dikonfirmasi ke pengurus pondok.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/psb#perlengkapan"
                  className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>Cek Perlengkapan &amp; Larangan</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <Link
                  href="/kontak"
                  className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>Hubungi Pengurus Pondok</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {facilities.map((facility) => (
                <li
                  key={facility}
                  className="flex items-center gap-2.5 rounded-[var(--radius-control)] border border-line bg-surface px-4 py-3 text-sm font-medium text-ink"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{facility}</span>
                </li>
              ))}
            </ul>
          </Card>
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
