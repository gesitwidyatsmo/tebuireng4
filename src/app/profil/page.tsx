import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Building2, CheckCircle2, Landmark, ShieldCheck } from "lucide-react";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { ArchFrame } from "@/components/shared/ArchFrame";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FACILITIES, SITE, WHY_US_ITEMS } from "@/data/site";
import { UNITS } from "@/data/units";
import { formatTanggalID } from "@/lib/ppdb";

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

const profilJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Beranda", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "Profil Pondok",
      item: `${SITE.url}/profil`,
    },
  ],
};

export default function ProfilPage() {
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
                {SITE.name}
              </h1>
              <p className="max-w-prose text-base leading-relaxed text-muted md:text-lg">
                Diresmikan pada{" "}
                <span className="font-semibold text-ink">
                  {formatTanggalID(SITE.establishedDate)}
                </span>{" "}
                oleh{" "}
                <span className="font-semibold text-ink">
                  {SITE.inauguratedBy}
                </span>
                , {SITE.name} hadir di {SITE.address.full} di bawah naungan{" "}
                {SITE.yayasan}.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <ButtonLink href="/psb" variant="primary">
                  Info PSB 2027/2028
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
                    src="/images/gedung-kelas.webp"
                    alt="Gedung ruang kelas tiga lantai dan lapangan olahraga Pondok Pesantren Tebuireng 4 Al-Ishlah"
                    width={1200}
                    height={588}
                    priority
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
                  {SITE.kemenagPermit} sejak{" "}
                  {formatTanggalID(SITE.kemenagPermitDate)}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">NSPP</dt>
                <dd className="font-mono font-semibold text-ink">{SITE.nspp}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Yayasan Penyelenggara</dt>
                <dd className="text-muted">{SITE.yayasan}</dd>
              </div>
            </dl>
          </Card>
        </Container>
      </Section>

      {/* 3. Pilar Pengasuhan & Unit */}
      <Section surface="cream">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Pilar Pendidikan"
            title="Prinsip pengasuhan dan pilihan jenjang"
            description="Naskah visi-misi resmi serta profil lengkap dewan pengasuh akan dilengkapi pada pembaruan tahap berikutnya bersama dokumen pondok."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {WHY_US_ITEMS.map((item) => (
              <Card key={item.title} className="space-y-2">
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
            {UNITS.map((unit) => (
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

      {/* 4. Fasilitas Pondok */}
      <Section surface="surface">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Sarana & Prasarana"
            title="Fasilitas pendukung keseharian santri"
            description="Lingkungan asrama dirancang untuk mendukung belajar, beribadah, berolahraga, dan istirahat dengan tenang."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FACILITIES.map((facility) => (
              <Card key={facility} className="flex items-center gap-3 p-5">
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

      <ClosingCTA />
    </main>
  );
}
