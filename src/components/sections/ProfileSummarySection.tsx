import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { GsapCountUp } from "@/components/motion/GsapSplitHeading";
import { MotionReveal } from "@/components/motion/MotionPrimitives";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import {
  FACILITIES,
  FOUNDING_HISTORY,
  HISTORY_STATS,
  SITE,
  SITE_MEDIA,
  VISI_MISI,
} from "@/data/site";

interface ProfileSummarySectionProps {
  nspp?: string;
  foundingLead?: string;
  visi?: string;
  historyStats?: typeof HISTORY_STATS;
  facilities?: string[];
  media?: typeof SITE_MEDIA.profileSummary;
}

export function ProfileSummarySection({
  nspp = SITE.nspp,
  foundingLead = FOUNDING_HISTORY.lead,
  visi = VISI_MISI.visi,
  historyStats = HISTORY_STATS,
  facilities = [...FACILITIES],
  media = SITE_MEDIA.profileSummary,
}: ProfileSummarySectionProps) {
  return (
    <Section id="profil-ringkas" surface="cream">
      <Container>
        <div className="grid gap-y-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-6">
          <div className="space-y-6 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end">
            <SectionHeading
              eyebrow="Profil & Sejarah Pondok"
              title="Lahir dari gotong royong warga Kuala Gading dan restu Tebuireng Pusat"
              description={foundingLead}
            />

            <Card className="border-primary/20 bg-primary-soft/45 p-5 md:p-6">
              <div className="flex items-start gap-3">
                <Compass
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-xs font-semibold tracking-widest text-primary uppercase">
                    Visi Pondok
                  </p>
                  <p className="font-heading text-base leading-snug font-bold text-ink md:text-lg">
                    &ldquo;{visi}&rdquo;
                  </p>
                </div>
              </div>
            </Card>

            <MotionReveal
              delay={0.08}
              className="space-y-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:space-y-0 sm:rounded-[var(--radius-card)] sm:border sm:border-line sm:bg-surface sm:p-5"
            >
              <div className="grid grid-cols-2 gap-3 sm:contents">
                <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
                  <div className="flex items-center gap-2.5 sm:block">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-primary-soft text-primary sm:hidden">
                      <Calendar
                        className="h-4 w-4"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="font-heading text-lg font-extrabold text-primary tabular-nums md:text-xl">
                      <GsapCountUp
                        value={historyStats.establishedYear.value}
                        startFrom={1995}
                      />
                    </p>
                  </div>
                  <p className="mt-2 text-xs leading-snug text-muted sm:mt-0.5 md:text-sm">
                    {historyStats.establishedYear.label}
                  </p>
                </div>

                <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
                  <div className="flex items-center gap-2.5 sm:block">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-primary-soft text-primary sm:hidden">
                      <MapPin
                        className="h-4 w-4"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="font-heading text-lg font-extrabold text-primary tabular-nums md:text-xl">
                      <GsapCountUp
                        value={historyStats.initialLandArea.value}
                        startFrom={0}
                        suffix={historyStats.initialLandArea.suffix}
                      />
                    </p>
                  </div>
                  <p className="mt-2 text-xs leading-snug text-muted sm:mt-0.5 md:text-sm">
                    {historyStats.initialLandArea.label}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-card)] border border-line bg-surface px-4 py-3.5 sm:flex-col-reverse sm:items-start sm:justify-start sm:gap-0.5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-primary sm:hidden"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-muted sm:font-normal md:text-sm">
                    NSPP Izin Kemenag
                  </span>
                </div>
                <span className="rounded-md bg-primary-soft/70 px-2.5 py-1 font-mono text-sm font-bold text-primary tabular-nums sm:rounded-none sm:bg-transparent sm:p-0 sm:font-heading sm:text-lg sm:font-extrabold md:text-xl">
                  {nspp}
                </span>
              </div>
            </MotionReveal>

          </div>

          <div className="space-y-5 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center">
            <MotionReveal delay={0.1}>
              <div className="overflow-hidden rounded-tl-[2.5rem] rounded-tr-[var(--radius-card)] rounded-br-[2.5rem] rounded-bl-[var(--radius-card)] border border-line bg-surface p-2 shadow-[var(--shadow-card)]">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-tl-[calc(2.5rem-0.375rem)] rounded-tr-[calc(var(--radius-card)-0.375rem)] rounded-br-[calc(2.5rem-0.375rem)] rounded-bl-[calc(var(--radius-card)-0.375rem)] bg-primary-soft/40">
                  <Image
                    src={media.src}
                    alt={media.alt}
                    width={media.width}
                    height={media.height}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
                  />
                </div>
              </div>
            </MotionReveal>

            <Card delayIndex={1} className="space-y-3 p-5">
              <p className="text-xs font-semibold tracking-widest text-primary uppercase">
                Sarana &amp; Fasilitas Pondok
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {facilities.map((facility) => (
                  <li
                    key={facility}
                    className="flex items-center gap-2 text-sm text-ink"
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
          </div>

          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start">
            <ButtonLink
              href="/profil"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              <span>Baca Sejarah &amp; Profil Lengkap</span>
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
