import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { BROCHURE_TOTAL, FEE_ITEMS, type FeeItem } from "@/data/fees";
import type { EducationUnit, UnitSlug } from "@/data/units";
import { computeTotalDaftarUlang, formatRupiah } from "@/lib/fees";

interface UnitCardProps {
  unit: EducationUnit;
  delayIndex?: number;
  feeItems?: FeeItem[];
  brochureTotal?: Record<UnitSlug, number>;
}

export function UnitCard({
  unit,
  delayIndex = 0,
  feeItems = FEE_ITEMS,
  brochureTotal = BROCHURE_TOTAL,
}: UnitCardProps) {
  const totalDaftarUlang = computeTotalDaftarUlang(
    unit.slug,
    feeItems,
    brochureTotal,
  );

  return (
    <Card
      interactive
      delayIndex={delayIndex}
      className="flex h-full flex-col justify-between gap-6"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="primary-soft">{unit.levelLabel}</Badge>
          <span className="text-xs font-medium text-muted">
            {unit.targetAudience}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <h3 className="font-heading text-xl font-bold text-ink md:text-2xl">
              {unit.shortName}
            </h3>
            <p className="text-base leading-relaxed text-muted">{unit.summary}</p>
          </div>
          <Image
            src={unit.logo.src}
            alt={unit.logo.alt}
            width={unit.logo.width}
            height={unit.logo.height}
            loading="lazy"
            className="h-12 w-auto shrink-0 object-contain"
          />
        </div>

        <ul className="space-y-2 border-t border-line pt-4">
          {unit.focus.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm text-ink">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-4 border-t border-line pt-4">
        <div>
          <p className="text-xs font-medium text-muted uppercase">
            Biaya daftar ulang
          </p>
          <p className="font-heading text-lg font-bold text-primary tabular-nums">
            {formatRupiah(totalDaftarUlang)}
          </p>
        </div>

        <ButtonLink
          href={`/jenjang/${unit.slug}`}
          variant="secondary"
          className="w-full"
        >
          <span>Lihat Program {unit.shortName}</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </ButtonLink>
      </div>
    </Card>
  );
}
