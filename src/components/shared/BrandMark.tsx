import Image from "next/image";
import { cn } from "@/lib/cn";

interface BrandMarkProps {
  tone?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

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
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-control)]",
          isLight ? "bg-cream/95 p-1 shadow-xs" : "",
        )}
      >
        <Image
          src="/brand/tebuireng4.webp"
          alt=""
          width={180}
          height={243}
          priority
          className="h-9 w-auto object-contain"
        />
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
