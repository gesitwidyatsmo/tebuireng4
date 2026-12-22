import Image from "next/image";
import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { SantriCutout } from "@/components/shared/SantriCutout";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PROGRAMS, type ProgramItem } from "@/data/schedule";

interface ProgramSectionProps {
  programs?: ProgramItem[];
}

export function ProgramSection({ programs = PROGRAMS }: ProgramSectionProps) {
  return (
    <Section id="program" surface="cream">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Program & Kegiatan"
          title="Pengajian kitab, tahsin Al-Qur'an, hingga pembinaan minat"
          description="Kegiatan inti santri di luar jam sekolah formal yang membiasakan adab, kedisiplinan, dan keilmuan."
        />

        <p className="text-xs font-medium text-muted md:hidden">
          Geser ke samping untuk melihat program lainnya &rarr;
        </p>

        <div
          role="region"
          aria-label="Daftar program dan kegiatan santri"
          tabIndex={0}
          className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto rounded-[var(--radius-card)] px-5 pb-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3"
        >
          {programs.map((program, idx) => (
            <Card
              key={program.title}
              interactive
              delayIndex={idx}
              className="flex w-[82vw] max-w-sm shrink-0 snap-start flex-col gap-4 p-0 overflow-hidden md:w-auto md:max-w-none"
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
      </Container>
    </Section>
  );
}
