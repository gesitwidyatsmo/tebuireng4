import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { BrandMark } from "@/components/shared/BrandMark";
import { GeoPattern } from "@/components/shared/GeoPattern";
import { Container } from "@/components/ui/Container";
import { OFFICIAL_WHATSAPP, type ContactPerson } from "@/data/contacts";
import { ACADEMIC_YEAR, OFFLINE_REGISTRATION } from "@/data/ppdb";
import { SITE } from "@/data/site";
import { UNITS, type EducationUnit } from "@/data/units";
import type { PsbOfflineInfoJson } from "@/db/schema";
import { waLink } from "@/lib/links";
import type { SiteIdentityData } from "@/lib/repositories/content";

interface FooterProps {
  site?: SiteIdentityData;
  officialWhatsapp?: ContactPerson;
  offlineRegistration?: PsbOfflineInfoJson;
  academicYear?: string;
  units?: EducationUnit[];
}

export function Footer({
  site = { ...SITE, address: { ...SITE.address } },
  officialWhatsapp = OFFICIAL_WHATSAPP,
  offlineRegistration = OFFLINE_REGISTRATION,
  academicYear = ACADEMIC_YEAR,
  units = UNITS,
}: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-primary-dark text-white">
      <GeoPattern />
      <Container className="relative py-14 pb-24 md:py-16 md:pb-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-[var(--radius-control)] py-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/40"
            >
              <BrandMark tone="light" />
            </Link>
            <p className="text-sm leading-relaxed text-white/80">
              {site.tagline} Pendidikan formal SMPIT &amp; SMAIT serta Salaf
              yang terpadu dengan Madrasah Diniyah.
            </p>
            <p className="text-xs font-medium text-accent">
              {site.kemenagPermit} · NSPP {site.nspp}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-sm font-bold tracking-wider text-accent uppercase">
              Jenjang
            </h2>
            <ul className="space-y-0.5 text-sm">
              {units.map((unit) => (
                <li key={unit.slug}>
                  <Link
                    href={`/jenjang/${unit.slug}`}
                    className="inline-flex min-h-11 items-center text-white/85 transition-colors hover:text-white hover:underline"
                  >
                    {unit.shortName} — {unit.levelLabel}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/psb"
                  className="inline-flex min-h-11 items-center font-medium text-accent transition-colors hover:underline"
                >
                  PSB {academicYear}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-sm font-bold tracking-wider text-accent uppercase">
              Informasi
            </h2>
            <ul className="space-y-0.5 text-sm">
              <li>
                <Link
                  href="/profil"
                  className="inline-flex min-h-11 items-center text-white/85 transition-colors hover:text-white hover:underline"
                >
                  Profil &amp; Sanad Pondok
                </Link>
              </li>
              <li>
                <Link
                  href="/kepesantrenan"
                  className="inline-flex min-h-11 items-center text-white/85 transition-colors hover:text-white hover:underline"
                >
                  Kepesantrenan &amp; Jadwal
                </Link>
              </li>
              <li>
                <Link
                  href="/galeri"
                  className="inline-flex min-h-11 items-center text-white/85 transition-colors hover:text-white hover:underline"
                >
                  Galeri Pondok
                </Link>
              </li>
              <li>
                <Link
                  href="/kabar"
                  className="inline-flex min-h-11 items-center text-white/85 transition-colors hover:text-white hover:underline"
                >
                  Kabar &amp; Pengumuman
                </Link>
              </li>
              <li>
                <Link
                  href="/profil/legalitas"
                  className="inline-flex min-h-11 items-center text-white/85 transition-colors hover:text-white hover:underline"
                >
                  Legalitas &amp; Akreditasi
                </Link>
              </li>
              <li>
                <Link
                  href="/psb#biaya"
                  className="inline-flex min-h-11 items-center text-white/85 transition-colors hover:text-white hover:underline"
                >
                  Rincian Biaya &amp; Syahriyah
                </Link>
              </li>
              <li>
                <Link
                  href="/psb#syarat"
                  className="inline-flex min-h-11 items-center text-white/85 transition-colors hover:text-white hover:underline"
                >
                  Syarat &amp; Alur Daftar
                </Link>
              </li>
              <li>
                <Link
                  href="/psb#faq"
                  className="inline-flex min-h-11 items-center text-white/85 transition-colors hover:text-white hover:underline"
                >
                  Pertanyaan Umum (FAQ)
                </Link>
              </li>
              <li>
                <Link
                  href="/kontak"
                  className="inline-flex min-h-11 items-center text-white/85 transition-colors hover:text-white hover:underline"
                >
                  Kontak &amp; Lokasi
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-sm font-bold tracking-wider text-accent uppercase">
              Hubungi Kami
            </h2>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <p>{site.address.full}</p>
                  <a
                    href={site.address.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 text-xs font-medium text-accent hover:underline"
                  >
                    <span>Buka Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-2.5 h-4 w-4 shrink-0 text-accent"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <a
                  href={waLink(undefined, officialWhatsapp.waNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 hover:text-white hover:underline"
                >
                  <span>
                    WA {officialWhatsapp.phoneDisplay} ({officialWhatsapp.name})
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>
                  Layanan offline: {offlineRegistration.days},{" "}
                  {offlineRegistration.hours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {site.copyrightYear} {site.yayasan} &middot; NSPP{" "}
            {site.nspp}
          </p>
          <p>Cabang ke-4 Pondok Pesantren Tebuireng Jombang</p>
        </div>
      </Container>
    </footer>
  );
}
