import { ArrowRight } from "lucide-react";
import { GalleryLightboxGrid } from "@/components/shared/GalleryLightboxGrid";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import {
  GALLERY_ITEMS,
  MAX_HOME_GALLERY_ITEMS,
  type GalleryItem,
} from "@/data/gallery";

interface GallerySectionProps {
  items?: GalleryItem[];
  maxItems?: number;
}

export function GallerySection({
  items = GALLERY_ITEMS,
  maxItems = MAX_HOME_GALLERY_ITEMS,
}: GallerySectionProps) {
  const visibleItems = items.slice(0, maxItems);

  return (
    <Section id="galeri" surface="cream">
      <Container className="grid gap-y-8 md:grid-cols-[1fr_auto] md:items-end md:gap-x-6 md:gap-y-8">
        <div className="md:col-start-1 md:row-start-1">
          <SectionHeading
            eyebrow="Galeri Pondok"
            title="Potret lingkungan dan keseharian santri"
            description="Ketuk foto untuk memperbesar dan melihat gambaran suasana belajar, gedung kelas, serta kegiatan santri."
          />
        </div>

        <div className="md:col-span-2 md:row-start-2">
          <GalleryLightboxGrid items={visibleItems} />
        </div>

        <div className="md:col-start-2 md:row-start-1 md:justify-self-end">
          <ButtonLink
            href="/galeri"
            variant="secondary"
            className="w-full shrink-0 sm:w-auto"
          >
            <span>Lihat Semua Galeri</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
