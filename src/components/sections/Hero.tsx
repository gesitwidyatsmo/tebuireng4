import { ArchFrame } from "@/components/shared/ArchFrame";
import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { StatusPSBBadge } from "@/components/shared/StatusPSBBadge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { HERO_COPY } from "@/data/site";

export function Hero() {
  return (
    <Section surface="cream" compact className="pt-10 pb-14 md:pt-14 md:pb-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <StatusPSBBadge />
              <span className="text-[13px] font-semibold tracking-widest text-primary uppercase">
                {HERO_COPY.eyebrow}
              </span>
            </div>

            <h1 className="font-heading text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] font-extrabold tracking-tight text-ink">
              {HERO_COPY.headline}
            </h1>

            <p className="max-w-prose text-base leading-relaxed text-muted md:text-lg">
              {HERO_COPY.subheadline}
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <ButtonLink href="/psb" variant="primary">
                {HERO_COPY.primaryCtaLabel}
              </ButtonLink>
              <ButtonLink href="/psb#biaya" variant="secondary">
                {HERO_COPY.secondaryCtaLabel}
              </ButtonLink>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <ArchFrame>
              <PlaceholderImage
                label="Kegiatan santri mengaji dan suasana Pondok Pesantren Tebuireng 4 Al-Ishlah"
                aspectClass="aspect-[4/5] md:aspect-[4/4]"
              />
            </ArchFrame>
          </div>
        </div>
      </Container>
    </Section>
  );
}
