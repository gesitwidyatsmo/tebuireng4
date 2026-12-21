import { MessageCircle } from "lucide-react";
import { GsapSplitHeading } from "@/components/motion/GsapSplitHeading";
import { MotionReveal } from "@/components/motion/MotionPrimitives";
import { GeoPattern } from "@/components/shared/GeoPattern";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { CLOSING_CTA_COPY } from "@/data/site";
import { psbFormUrl, waLink } from "@/lib/links";

interface ClosingCTAProps {
  /** Jika true, tombol primer mengarah langsung ke formulir PSB eksternal (mis. di halaman /psb). */
  directToForm?: boolean;
  eyebrow?: string;
  headline?: string;
  description?: string;
  primaryLabel?: string;
  waMessage?: string;
  footnote?: string;
}

export function ClosingCTA({
  directToForm = false,
  eyebrow = CLOSING_CTA_COPY.eyebrow,
  headline = CLOSING_CTA_COPY.headline,
  description = CLOSING_CTA_COPY.description,
  primaryLabel = CLOSING_CTA_COPY.primaryCtaLabel,
  waMessage,
  footnote,
}: ClosingCTAProps) {
  return (
    <Section surface="primary-dark">
      <GeoPattern />
      <Container className="relative">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <MotionReveal y={10}>
            <p className="text-[13px] font-semibold tracking-widest text-accent uppercase">
              {eyebrow}
            </p>
          </MotionReveal>
          <GsapSplitHeading
            as="h2"
            text={headline}
            className="font-heading text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] font-extrabold tracking-tight text-white"
          />
          <MotionReveal delay={0.12} y={12}>
            <p className="mx-auto max-w-prose text-base leading-relaxed text-white/85 md:text-lg">
              {description}
            </p>
          </MotionReveal>

          <MotionReveal
            delay={0.2}
            y={14}
            className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row"
          >
            {directToForm ? (
              <ButtonLink
                href={psbFormUrl("closing-cta")}
                external
                variant="primary"
                className="w-full sm:w-auto"
              >
                {primaryLabel}
              </ButtonLink>
            ) : (
              <ButtonLink
                href="/psb"
                variant="primary"
                className="w-full sm:w-auto"
              >
                {primaryLabel}
              </ButtonLink>
            )}

            <ButtonLink
              href={waLink(waMessage)}
              external
              variant="whatsapp"
              className="w-full sm:w-auto"
            >
              <MessageCircle
                className="h-5 w-5 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{CLOSING_CTA_COPY.secondaryCtaLabel}</span>
            </ButtonLink>
          </MotionReveal>
          {footnote && (
            <p className="text-xs text-white/75">{footnote}</p>
          )}
        </div>
      </Container>
    </Section>
  );
}
