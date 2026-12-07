import { cn } from "@/lib/cn";

interface BrandMarkProps {
  tone?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

/**
 * Penanda logo sementara sampai file logo vektor resmi dari desainer tersedia.
 * TODO(brand): ganti emblem SVG ini dengan logo resmi Tebuireng 4 Al-Ishlah.
 */
export function BrandMark({
  tone = "dark",
  compact = false,
  className,
}: BrandMarkProps) {
  const isLight = tone === "light";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-control)] border",
          isLight
            ? "border-accent/40 bg-white/10 text-accent"
            : "border-primary/20 bg-primary text-accent",
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M12 2.5L14.8 7.2L20.2 6.8L17.6 11.6L21.5 15.2L16.2 16.5L16.6 21.8L12 19L7.4 21.8L7.8 16.5L2.5 15.2L6.4 11.6L3.8 6.8L9.2 7.2L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      </span>
      <span className="flex flex-col leading-tight whitespace-nowrap">
        <span
          className={cn(
            "font-heading text-base font-extrabold tracking-tight",
            isLight ? "text-white" : "text-ink",
          )}
        >
          Tebuireng 4
        </span>
        {!compact && (
          <span
            className={cn(
              "text-xs font-medium",
              isLight ? "text-white/75" : "text-muted",
            )}
          >
            Al-Ishlah
            <span className="hidden sm:inline"> &middot; Indragiri Hulu</span>
          </span>
        )}
      </span>
    </span>
  );
}
