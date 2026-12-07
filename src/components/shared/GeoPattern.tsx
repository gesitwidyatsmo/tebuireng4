import { useId } from "react";
import { cn } from "@/lib/cn";

interface GeoPatternProps {
  className?: string;
}

/**
 * Pola geometris Islami klasik (Rub el Hizb & anyaman Girih delapan lipat)
 * yang menyambung mulus antar-ubin untuk latar section hijau gelap.
 */
export function GeoPattern({ className }: GeoPatternProps) {
  const patternId = useId();

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full text-accent opacity-[0.08]",
        className,
      )}
    >
      <defs>
        <pattern
          id={patternId}
          width="96"
          height="96"
          patternUnits="userSpaceOnUse"
        >
          {/* Rub el Hizb (dua persegi bertumpuk 45°) di pusat ubin */}
          <rect
            x="32"
            y="32"
            width="32"
            height="32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <polygon
            points="48,25 71,48 48,71 25,48"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />

          {/* Anyaman Girih penghubung ke tepi ubin & bintang pojok */}
          <path
            d={[
              "M48 0V25 M48 71V96 M0 48H25 M71 48H96",
              "M16 0L0 16 M80 0L96 16 M80 96L96 80 M16 96L0 80",
              "M32 32L16 0 M32 32L0 16",
              "M64 32L80 0 M64 32L96 16",
              "M64 64L80 96 M64 64L96 80",
              "M32 64L16 96 M32 64L0 80",
            ].join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />

          {/* Ornamen rosetta kecil di pusat Rub el Hizb */}
          <circle
            cx="48"
            cy="48"
            r="5.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <circle cx="48" cy="48" r="1.75" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
