import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { KABAR_ITEMS, type KabarItem } from "@/data/kabar";

interface KabarPreviewSectionProps {
  items?: KabarItem[];
}

export function KabarPreviewSection({
  items = KABAR_ITEMS,
}: KabarPreviewSectionProps) {
  const latestItems = items.slice(0, 3);

  return (
    <Section id="kabar" surface="surface">
      <Container className="grid gap-y-8 md:grid-cols-[1fr_auto] md:items-end md:gap-x-6 md:gap-y-10">
        <div className="md:col-start-1 md:row-start-1">
          <SectionHeading
            eyebrow="Kabar & Pengumuman"
            title="Informasi terbaru dan arsip kegiatan pondok"
            description="Pengumuman resmi PSB, catatan sejarah lembaga, serta agenda tahunan santri Pondok Pesantren Tebuireng 4 Al-Ishlah."
          />
        </div>

        <div className="grid gap-6 md:col-span-2 md:row-start-2 md:grid-cols-3 md:gap-8">
          {latestItems.map((item, idx) => (
            <Card
              key={item.slug}
              interactive
              delayIndex={idx}
              className="flex h-full flex-col overflow-hidden p-0"
            >
              {item.image ? (
                <div className="aspect-[16/10] w-full overflow-hidden bg-primary-soft/40">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out md:group-hover:scale-[1.04]"
                  />
                </div>
              ) : (
                <PlaceholderImage
                  label={`Dokumentasi ${item.category}`}
                  aspectClass="aspect-[16/10]"
                />
              )}

              <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      variant={
                        item.category === "Pengumuman"
                          ? "accent-soft"
                          : "primary-soft"
                      }
                    >
                      {item.category}
                    </Badge>
                    <span className="text-xs font-medium text-muted">
                      {item.dateLabel}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg leading-snug font-bold text-ink">
                    <Link
                      href={`/kabar/${item.slug}`}
                      className="hover:text-primary hover:underline"
                    >
                      {item.title}
                    </Link>
                  </h3>

                  <p className="line-clamp-3 text-sm leading-relaxed text-muted">
                    {item.excerpt}
                  </p>
                </div>

                <Link
                  href={`/kabar/${item.slug}`}
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>Baca selengkapnya</span>
                  <ArrowRight
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Card>
          ))}
        </div>

        <div className="md:col-start-2 md:row-start-1 md:justify-self-end">
          <ButtonLink
            href="/kabar"
            variant="secondary"
            className="w-full shrink-0 sm:w-auto"
          >
            <span>Lihat Semua Kabar</span>
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
