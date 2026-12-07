import { cn } from "@/lib/cn";

interface GeoPatternProps {
  className?: string;
}

/** Pola geometris bintang delapan Islami tipis untuk latar section gelap. */
export function GeoPattern({ className }: GeoPatternProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full text-accent opacity-[0.06]",
        className,
      )}
    >
      <defs>
        <pattern
          id="tebuireng-girih"
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M32 4L38 22L56 16L42 32L56 48L38 42L32 60L26 42L8 48L22 32L8 16L26 22Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle
            cx="32"
            cy="32"
            r="6"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#tebuireng-girih)" />
    </svg>
  );
}
