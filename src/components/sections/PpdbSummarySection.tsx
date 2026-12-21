import Link from "next/link";
import { ArrowRight, CalendarDays, Wallet } from "lucide-react";
import { StatusPSBBadge } from "@/components/shared/StatusPSBBadge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { BIAYA_PENDAFTARAN, SYAHRIYAH_PER_BULAN } from "@/data/fees";
import {
  ACADEMIC_YEAR,
  GELOMBANG_LIST,
  OFFLINE_REGISTRATION,
  PSB_STEPS,
} from "@/data/ppdb";
import { UNITS } from "@/data/units";
import {
  formatRupiah,
  getMinimumDaftarUlang,
  hitungTotalDaftarUlang,
} from "@/lib/fees";
import { formatRentangTanggalID, formatTanggalID } from "@/lib/ppdb";

export function PpdbSummarySection() {
  const minDaftarUlang = getMinimumDaftarUlang();

  return (
    <Section id="info-psb" surface="cream">
      <Container className="grid gap-y-8 md:grid-cols-[1fr_auto] md:items-end md:gap-x-6 md:gap-y-10">
        <div className="space-y-4 md:col-start-1 md:row-start-1">
          <StatusPSBBadge />
          <SectionHeading
            eyebrow="Penerimaan Santri Baru"
            title={`Info PSB Tahun Ajaran ${ACADEMIC_YEAR}`}
            description="Jadwal gelombang, rincian biaya per jenjang, daftar persyaratan, dan alur pendaftaran online tersedia terbuka di halaman khusus PSB."
          />
        </div>

        <div className="grid gap-6 md:col-span-2 md:row-start-2 lg:grid-cols-2 lg:gap-8">
          <Card delayIndex={0} className="flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 text-primary">
                <CalendarDays
                  className="h-5 w-5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h3 className="font-heading text-xl font-bold text-ink">
                  Jadwal Gelombang
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {GELOMBANG_LIST.map((wave) => (
                  <div
                    key={wave.id}
                    className="space-y-2 rounded-[var(--radius-control)] border border-line bg-cream/60 p-4"
                  >
                    <p className="font-heading text-base font-bold text-primary">
                      {wave.nama}
                    </p>
                    <dl className="space-y-1.5 text-sm">
                      <div>
                        <dt className="text-xs text-muted">Pendaftaran</dt>
                        <dd className="font-semibold text-ink">
                          {formatRentangTanggalID(
                            wave.daftarMulai,
                            wave.daftarSelesai,
                          )}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted">Tes masuk</dt>
                        <dd className="font-medium text-ink">
                          {formatTanggalID(wave.tes)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted">Pengumuman</dt>
                        <dd className="font-medium text-ink">
                          {formatTanggalID(wave.pengumuman)}
                        </dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-line pt-4 text-sm text-muted">
              <span className="font-semibold text-ink">Layanan offline:</span>{" "}
              {OFFLINE_REGISTRATION.days}, {OFFLINE_REGISTRATION.hours} di{" "}
              {OFFLINE_REGISTRATION.location}.
            </div>
          </Card>

          <Card delayIndex={1} className="flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 text-primary">
                <Wallet
                  className="h-5 w-5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h3 className="font-heading text-xl font-bold text-ink">
                  Ringkasan Biaya &amp; Alur
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-[var(--radius-control)] border border-line bg-cream/60 p-3 xl:p-3.5">
                  <p className="text-xs text-muted">Pendaftaran</p>
                  <p className="mt-1 font-heading text-sm font-bold text-ink tabular-nums xl:text-base">
                    {formatRupiah(BIAYA_PENDAFTARAN)}
                  </p>
                </div>
                <div className="rounded-[var(--radius-control)] border border-line bg-cream/60 p-3 xl:p-3.5">
                  <p className="text-xs text-muted">Daftar ulang mulai</p>
                  <p className="mt-1 font-heading text-sm font-bold text-primary tabular-nums xl:text-base">
                    {formatRupiah(minDaftarUlang)}
                  </p>
                </div>
                <div className="rounded-[var(--radius-control)] border border-line bg-cream/60 p-3 xl:p-3.5">
                  <p className="text-xs text-muted">Syahriyah / bulan</p>
                  <p className="mt-1 font-heading text-sm font-bold text-ink tabular-nums xl:text-base">
                    {formatRupiah(SYAHRIYAH_PER_BULAN)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                {UNITS.map((unit) => (
                  <span key={unit.slug}>
                    {unit.shortName}:{" "}
                    <strong className="text-ink tabular-nums">
                      {formatRupiah(hitungTotalDaftarUlang(unit.slug))}
                    </strong>
                  </span>
                ))}
              </div>

              <ol className="grid gap-2 border-t border-line pt-4 sm:grid-cols-2">
                {PSB_STEPS.map((step) => (
                  <li
                    key={step.stepNumber}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-soft font-heading text-xs font-bold text-primary tabular-nums">
                      {step.stepNumber}
                    </span>
                    <span className="pt-0.5 font-medium">{step.title}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2 text-sm">
              <Link
                href="/psb#biaya"
                className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline"
              >
                Rincian biaya per komponen &rarr;
              </Link>
              <Link
                href="/psb#syarat"
                className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline"
              >
                Cek syarat berkas &rarr;
              </Link>
            </div>
          </Card>
        </div>

        <div className="md:col-start-2 md:row-start-1 md:justify-self-end">
          <ButtonLink
            href="/psb"
            variant="primary"
            className="w-full shrink-0 sm:w-auto"
          >
            <span>Lihat Biaya &amp; Syarat Lengkap</span>
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
