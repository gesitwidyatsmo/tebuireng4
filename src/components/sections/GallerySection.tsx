import { ArrowRight } from "lucide-react";
import { GalleryLightboxGrid } from "@/components/shared/GalleryLightboxGrid";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { GALLERY_ITEMS, MAX_HOME_GALLERY_ITEMS } from "@/data/gallery";

export function GallerySection() {
  const items = GALLERY_ITEMS.slice(0, MAX_HOME_GALLERY_ITEMS);

  return (
    <Section id="galeri" surface="cream">
      <Container className="space-y-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Galeri Pondok"
            title="Potret lingkungan dan keseharian santri"
            description="Ketuk foto untuk memperbesar dan melihat gambaran suasana belajar, gedung kelas, serta kegiatan santri."
          />

          <ButtonLink href="/kepesantrenan" variant="secondary" className="shrink-0">
            <span>Lihat Kehidupan Santri</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </ButtonLink>
        </div>

        <GalleryLightboxGrid items={items} />
      </Container>
    </Section>
  );
}
