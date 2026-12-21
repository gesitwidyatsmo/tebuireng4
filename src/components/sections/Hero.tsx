import { ArchFrame } from "@/components/shared/ArchFrame";
import { SantriCutout } from "@/components/shared/SantriCutout";
import { StatusPSBBadge } from "@/components/shared/StatusPSBBadge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  ACTIVE_HERO_SETTINGS,
  HERO_COPY,
  SITE_MEDIA,
  type HeroDisplaySettings,
} from "@/data/site";

interface HeroProps {
  settings?: HeroDisplaySettings;
}

export function Hero({ settings = ACTIVE_HERO_SETTINGS }: HeroProps) {
  return (
    <Section surface="cream" compact className="pt-10 pb-14 md:pt-14 md:pb-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              {settings.showPsbBadge && <StatusPSBBadge />}
              <span className="text-[13px] font-semibold tracking-widest text-primary uppercase">
                {settings.eyebrowText}
              </span>
            </div>

            <h1 className="font-heading text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] font-extrabold tracking-tight text-ink">
              {HERO_COPY.headline}
            </h1>

            <p className="max-w-prose text-base leading-relaxed text-muted md:text-lg">
              {HERO_COPY.subheadline}
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <ButtonLink href={settings.primaryCta.href} variant="primary">
                {settings.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={settings.secondaryCta.href} variant="secondary">
                {settings.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <ArchFrame>
              <SantriCutout
                src={SITE_MEDIA.heroCutout.src}
                width={SITE_MEDIA.heroCutout.width}
                height={SITE_MEDIA.heroCutout.height}
                alt={SITE_MEDIA.heroCutout.alt}
                aspectClass="aspect-[4/4] md:aspect-[4/4]"
                priority
              />
            </ArchFrame>
          </div>
        </div>
      </Container>
    </Section>
  );
}
