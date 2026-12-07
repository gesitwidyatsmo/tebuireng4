import { Camera } from "lucide-react";
import { cn } from "@/lib/cn";

interface PlaceholderImageProps {
  label: string;
  aspectClass?: string;
  className?: string;
}

/**
 * Placeholder foto sementara dengan rasio terkunci sebelum sesi foto Fase 1b.
 * TODO(foto): ganti dengan komponen Image (next/image) setelah aset foto resmi tersedia.
 */
export function PlaceholderImage({
  label,
  aspectClass = "aspect-[4/3]",
  className,
}: PlaceholderImageProps) {
  return (
    <div
      role="img"
      aria-label={label}
      data-todo-foto={label}
      className={cn(
        "relative flex w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary-soft via-cream to-accent-soft p-6 text-center",
        aspectClass,
        className,
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/20 bg-surface/90 text-primary shadow-xs">
        <Camera className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      </div>
      <div className="max-w-xs space-y-1">
        <p className="text-xs font-semibold tracking-wider text-primary uppercase">
          Dokumentasi Pondok
        </p>
        <p className="text-sm leading-snug text-muted">{label}</p>
      </div>
    </div>
  );
}
