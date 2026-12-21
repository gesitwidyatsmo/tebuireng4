import Image from "next/image";
import { GeoPattern } from "@/components/shared/GeoPattern";
import { SITE_MEDIA } from "@/data/site";
import { cn } from "@/lib/cn";

interface SantriCutoutProps {
  src?: string;
  width?: number;
  height?: number;
  alt: string;
  aspectClass?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Menampilkan foto cutout santri di atas latar gradasi hijau-krem dan pola girih halus
 * agar seluruh santri tampil utuh tanpa terpotong di berbagai rasio layar.
 */
export function SantriCutout({
  src = SITE_MEDIA.heroCutout.src,
  width = SITE_MEDIA.heroCutout.width,
  height = SITE_MEDIA.heroCutout.height,
  alt,
  aspectClass = "aspect-[4/3]",
  priority = false,
  className,
}: SantriCutoutProps) {
  return (
    <div
      className={cn(
        "relative flex w-full items-end justify-center overflow-hidden bg-gradient-to-b from-primary-soft via-cream to-accent-soft",
        aspectClass,
        className,
      )}
    >
      <GeoPattern className="text-primary opacity-[0.06]" />
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? undefined : "lazy"}
        className="relative z-10 h-full w-full object-contain object-bottom px-3 pt-4 transition-transform duration-500 ease-out md:group-hover:scale-[1.03]"
      />
    </div>
  );
}
