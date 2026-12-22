import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRightLeft,
  ArrowUpRight,
  Building,
  Clock,
  Landmark,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { CopyButton } from "@/components/shared/CopyButton";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { FeeTable } from "@/components/shared/FeeTable";
import { PackingGuideTabs } from "@/components/shared/PackingGuideTabs";
import { RequirementsChecklist } from "@/components/shared/RequirementsChecklist";
import { ScheduleWaves } from "@/components/shared/ScheduleWaves";
import { StatusPSBBadge } from "@/components/shared/StatusPSBBadge";
import { StepFlow } from "@/components/shared/StepFlow";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { WA_TEMPLATES } from "@/data/contacts";
import { formatRupiah } from "@/lib/fees";
import { psbFormUrl, psbStatusUrl, waLink } from "@/lib/links";
import {
  getContactsData,
  getFaqData,
  getFeesData,
  getPackingGuidesData,
  getPsbData,
  getSiteContent,
  getUnitsData,
} from "@/lib/repositories/content";

export async function generateMetadata(): Promise<Metadata> {
  const [psb, siteBundle] = await Promise.all([getPsbData(), getSiteContent()]);
  return {
    title: `Biaya & PSB ${psb.academicYear}`,
    description: `Jadwal Gelombang I & II, rincian biaya daftar ulang, syahriyah, syarat berkas, dan alur pendaftaran PSB ${psb.academicYear} ${siteBundle.site.name}.`,
    alternates: {
      canonical: "/psb",
    },
    openGraph: {
      title: `Biaya & PSB ${psb.academicYear} | ${siteBundle.site.name}`,
      description: `Informasi lengkap pendaftaran santri baru, rincian biaya SMPIT/SMAIT/Salaf, dan jadwal PSB ${psb.academicYear}.`,
      url: `${siteBundle.site.url}/psb`,
      siteName: siteBundle.site.name,
      locale: "id_ID",
      type: "website",
    },
  };
}

export default async function PsbPage() {
  const [psb, fees, units, faq, packingGuides, contacts, siteBundle] =
    await Promise.all([
      getPsbData(),
      getFeesData(),
      getUnitsData(),
      getFaqData(),
      getPackingGuidesData(),
      getContactsData(),
      getSiteContent(),
    ]);

  const officialWaNumber = contacts.officialWhatsapp.waNumber;

  const psbJsonLd = {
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
            name: `Biaya & PSB ${psb.academicYear}`,
            item: `${siteBundle.site.url}/psb`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(psbJsonLd),
        }}
      />

      {/* 1. Header Ringkas */}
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
              <li className="font-medium text-ink">
                Biaya &amp; PSB {psb.academicYear}
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-5">
            <StatusPSBBadge waves={psb.waves} academicYear={psb.academicYear} />

            <h1 className="font-heading text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.1] font-extrabold tracking-tight text-ink">
              Penerimaan Santri Baru {psb.academicYear}
            </h1>

            <p className="max-w-prose text-base leading-relaxed text-muted md:text-lg">
              Informasi resmi jadwal gelombang, rincian biaya SMPIT, SMAIT, dan
              Salaf, syarat berkas, hingga alur pendaftaran online dan offline.
            </p>

            <div className="space-y-2 pt-1">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink
                  href={psbFormUrl("psb-hero", psb.formUrl)}
                  external
                  variant="primary"
                >
                  Isi Formulir Pendaftaran
                </ButtonLink>
                <ButtonLink
                  href={waLink(undefined, officialWaNumber)}
                  external
                  variant="whatsapp"
                >
                  <MessageCircle
                    className="h-5 w-5 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Tanya via WhatsApp</span>
                </ButtonLink>
              </div>
              <p className="text-xs text-muted">
                Anda akan diarahkan ke Portal Pendaftaran resmi{" "}
                <span className="font-medium text-ink">psbtebuireng4.com</span>.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. Jadwal Gelombang */}
      <Section id="jadwal" surface="surface">
        <Container className="space-y-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Jadwal Pendaftaran"
              title={`Gelombang I & II Tahun Ajaran ${psb.academicYear}`}
              description="Pendaftaran online dibuka setiap hari sesuai rentang jadwal gelombang di bawah ini."
            />

            <ButtonLink
              href={psbStatusUrl(psb.statusUrl)}
              external
              variant="secondary"
              size="sm"
              className="shrink-0 self-start md:self-end"
            >
              Cek Status Pendaftaran
            </ButtonLink>
          </div>

          <ScheduleWaves waves={psb.waves} academicYear={psb.academicYear} />
        </Container>
      </Section>

      {/* 3. Rincian Biaya */}
      <Section id="biaya" surface="cream">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Rincian Biaya"
            title="Transparan untuk semua jenjang"
            description="Rincian biaya pendaftaran, daftar ulang per komponen, serta syahriyah bulanan."
          />

          <FeeTable
            units={units}
            feeItems={fees.items}
            brochureTotal={fees.brochureTotal}
            biayaPendaftaran={fees.biayaPendaftaran}
            syahriyahPerBulan={fees.syahriyahPerBulan}
          />

          <div className="grid gap-5 md:grid-cols-2">
            <Card className="border-accent/40 bg-accent-soft space-y-3">
              <div className="flex items-center gap-2.5">
                <AlertCircle
                  className="h-5 w-5 shrink-0 text-accent-dark"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h3 className="font-heading text-lg font-bold text-ink">
                  Ketentuan Pembayaran
                </h3>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-ink">
                {fees.feeTerms.map((term) => (
                  <li key={term} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-dark"
                      aria-hidden="true"
                    />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="space-y-3">
              <h3 className="font-heading text-lg font-bold text-ink">
                Catatan Syahriyah &amp; Alumni Internal
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {fees.syahriyahNote}
              </p>
              <p className="text-sm leading-relaxed text-muted">
                {fees.alumniInternalSmait.note}
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* 4. Syarat & Checklist */}
      <Section id="syarat" surface="surface">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Persyaratan Berkas"
            title="Checklist dokumen yang perlu disiapkan"
            description="Salin checklist di bawah ini atau kirim ke WhatsApp untuk memudahkan persiapan berkas Ananda."
          />

          <RequirementsChecklist
            requirements={psb.requirements}
            academicYear={psb.academicYear}
            officialWaNumber={officialWaNumber}
          />
        </Container>
      </Section>

      {/* 5. Alur Pendaftaran & Rekening Pembayaran */}
      <Section id="alur" surface="cream">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Alur Pendaftaran"
            title="Langkah pendaftaran & pembayaran biaya formulir"
            description="Ikuti empat langkah berikut agar pendaftaran Ananda tercatat dengan benar."
          />

          <StepFlow steps={psb.steps} />

          <Card className="border-primary/25 bg-surface p-6 md:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  <Landmark className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Rekening Resmi Biaya Pendaftaran</span>
                </div>
                <h3 className="font-heading text-2xl font-extrabold text-ink tabular-nums">
                  {formatRupiah(psb.paymentInfo.registrationFee)} &middot;{" "}
                  {psb.paymentInfo.bank}
                </h3>
                <p className="text-base text-muted">
                  No. Rekening:{" "}
                  <span className="font-mono font-bold text-ink">
                    {psb.paymentInfo.accountNumber}
                  </span>{" "}
                  a.n.{" "}
                  <span className="font-semibold text-ink">
                    {psb.paymentInfo.accountHolder}
                  </span>
                </p>
                <p className="text-sm text-muted">
                  Setelah transfer, kirim bukti pembayaran ke{" "}
                  <span className="font-semibold text-ink">
                    {psb.paymentInfo.confirmationPhone} ({psb.paymentInfo.confirmationName})
                  </span>
                  .
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                <CopyButton
                  textToCopy={psb.paymentInfo.accountNumber}
                  label="Salin No. Rekening"
                  copiedLabel="Rekening Tersalin!"
                  size="md"
                />
                <ButtonLink
                  href={waLink(
                    "Assalamu'alaikum, saya ingin mengonfirmasi pembayaran pendaftaran PSB Tebuireng 4 Al-Ishlah.",
                    psb.paymentInfo.confirmationWaNumber,
                  )}
                  external
                  variant="whatsapp"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Konfirmasi Bayar</span>
                </ButtonLink>
              </div>
            </div>
          </Card>
        </Container>
      </Section>

      {/* 6. Pendaftaran Offline & Santri Pindahan */}
      <Section id="offline" surface="surface">
        <Container className="grid gap-6 md:grid-cols-2 md:gap-8">
          <Card className="flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                <Building className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Layanan Tatap Muka</span>
              </div>
              <h2 className="font-heading text-2xl font-bold text-ink">
                Pendaftaran Offline
              </h2>
              <ul className="space-y-3 text-sm md:text-base">
                <li className="flex items-start gap-2.5">
                  <Clock
                    className="mt-1 h-4 w-4 shrink-0 text-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-ink">
                      {psb.offlineRegistration.days}
                    </p>
                    <p className="text-muted">{psb.offlineRegistration.hours}</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-ink">
                      {psb.offlineRegistration.location}
                    </p>
                    <p className="text-muted">
                      {psb.offlineRegistration.secretariat}
                    </p>
                  </div>
                </li>
              </ul>
              <p className="rounded-[var(--radius-control)] bg-cream p-3.5 text-sm text-muted">
                {psb.offlineRegistration.note}
              </p>
            </div>

            <a
              href={siteBundle.site.address.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              <span>Buka Lokasi di Google Maps</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Card>

          <Card className="flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                <ArrowRightLeft
                  className="h-4 w-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>Ketentuan Khusus</span>
              </div>
              <h2 className="font-heading text-2xl font-bold text-ink">
                {psb.transferStudentInfo.title}
              </h2>
              <p className="text-base leading-relaxed text-muted">
                {psb.transferStudentInfo.instruction}
              </p>
              <p className="text-sm leading-relaxed text-muted">
                Silakan hubungi panitia melalui WhatsApp terlebih dahulu untuk
                menjadwalkan pertemuan dengan kepala sekolah unit SMPIT atau
                SMAIT.
              </p>
            </div>

            <ButtonLink
              href={waLink(WA_TEMPLATES.transferStudent, officialWaNumber)}
              external
              variant="whatsapp"
              className="w-full sm:w-auto"
            >
              <MessageCircle
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Konsultasi Santri Pindahan</span>
            </ButtonLink>
          </Card>
        </Container>
      </Section>

      {/* 7. Perlengkapan Masuk Pondok & Barang Dilarang */}
      <Section id="perlengkapan" surface="cream">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Perlengkapan Masuk Pondok"
            title="Barang yang harus dibawa & barang yang dilarang"
            description="Panduan resmi perlengkapan pribadi, pakaian, peralatan belajar, serta barang terlarang untuk santri putra dan putri."
          />

          <PackingGuideTabs
            guides={packingGuides}
            academicYear={psb.academicYear}
            officialWaNumber={officialWaNumber}
          />
        </Container>
      </Section>

      {/* 8. FAQ PSB */}
      <Section id="faq" surface="surface">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="FAQ PSB"
            title="Pertanyaan seputar pendaftaran, biaya, dan tes masuk"
          />

          <FAQAccordion scope="all" items={faq} />
        </Container>
      </Section>

      {/* 9. CTA Akhir */}
      <ClosingCTA
        directToForm
        eyebrow={siteBundle.closingCta.eyebrow}
        headline={`Siap Daftarkan Ananda di PSB ${psb.academicYear}?`}
        description="Lengkapi formulir online melalui portal resmi, atau konsultasikan terlebih dahulu bersama panitia kami via WhatsApp."
        primaryLabel="Isi Formulir Pendaftaran"
        secondaryLabel={siteBundle.closingCta.secondaryCtaLabel}
        officialWaNumber={officialWaNumber}
        psbFormBaseUrl={psb.formUrl}
        footnote="Anda akan diarahkan ke Portal Pendaftaran resmi psbtebuireng4.com."
      />
    </main>
  );
}
