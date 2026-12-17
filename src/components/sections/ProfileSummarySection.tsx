import Image from "next/image";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";
import { ArchFrame } from "@/components/shared/ArchFrame";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FACILITIES, FOUNDING_HISTORY, SITE, VISI_MISI } from "@/data/site";

export function ProfileSummarySection() {
  return (
    <Section id="profil-ringkas" surface="cream">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <SectionHeading
              eyebrow="Profil & Sejarah Pondok"
              title="Lahir dari gotong royong warga Kuala Gading dan restu Tebuireng Pusat"
              description={FOUNDING_HISTORY.lead}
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
                    &ldquo;{VISI_MISI.visi}&rdquo;
                  </p>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-3 gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-4 md:p-5">
              <div>
                <p className="font-heading text-lg font-extrabold text-primary tabular-nums md:text-xl">
                  2014
                </p>
                <p className="text-xs text-muted md:text-sm">
                  Diresmikan Gus Sholah
                </p>
              </div>
              <div>
                <p className="font-heading text-lg font-extrabold text-primary tabular-nums md:text-xl">
                  2 Ha
                </p>
                <p className="text-xs text-muted md:text-sm">
                  Hibah lahan desa
                </p>
              </div>
              <div>
                <p className="font-heading text-lg font-extrabold text-primary tabular-nums md:text-xl">
                  {SITE.nspp}
                </p>
                <p className="text-xs text-muted md:text-sm">
                  NSPP Izin Kemenag
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/profil" variant="secondary">
                <span>Baca Sejarah &amp; Profil Lengkap</span>
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </ButtonLink>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <ArchFrame>
              <div className="aspect-[16/10] w-full overflow-hidden bg-primary-soft/40">
                <Image
                  src="/images/gedung-kelas.webp"
                  alt="Gedung ruang kelas tiga lantai dan lapangan olahraga Pondok Pesantren Tebuireng 4 Al-Ishlah"
                  width={1200}
                  height={588}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </ArchFrame>

            <Card className="space-y-3 p-5">
              <p className="text-xs font-semibold tracking-widest text-primary uppercase">
                Sarana &amp; Fasilitas Pondok
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {FACILITIES.map((facility) => (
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
        </div>
      </Container>
    </Section>
  );
}
