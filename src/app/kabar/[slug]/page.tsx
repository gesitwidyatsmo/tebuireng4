import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  getContactsData,
  getPsbData,
  getPublishedKabarBySlug,
  getPublishedKabarPosts,
  getSiteContent,
} from "@/lib/repositories/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [item, siteBundle] = await Promise.all([
    getPublishedKabarBySlug(slug),
    getSiteContent(),
  ]);
  if (!item) return {};

  return {
    title: item.title,
    description: item.excerpt,
    alternates: {
      canonical: `/kabar/${item.slug}`,
    },
    openGraph: {
      title: `${item.title} | ${siteBundle.site.name}`,
      description: item.excerpt,
      url: `${siteBundle.site.url}/kabar/${item.slug}`,
      siteName: siteBundle.site.name,
      locale: "id_ID",
      type: "article",
    },
  };
}

export default async function KabarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [item, allPosts, siteBundle, contacts, psb] = await Promise.all([
    getPublishedKabarBySlug(slug),
    getPublishedKabarPosts(),
    getSiteContent(),
    getContactsData(),
    getPsbData(),
  ]);

  if (!item) {
    notFound();
  }

  const otherItems = allPosts
    .filter((entry) => entry.slug !== item.slug)
    .slice(0, 4);

  const { site, closingCta } = siteBundle;

  const detailJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Kabar & Pengumuman",
        item: `${site.url}/kabar`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: item.title,
        item: `${site.url}/kabar/${item.slug}`,
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(detailJsonLd) }}
      />

      <Section surface="cream" compact className="pt-8 pb-12 md:pt-12 md:pb-16">
        <Container className="space-y-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary hover:underline">
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/kabar"
                  className="hover:text-primary hover:underline"
                >
                  Kabar
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="line-clamp-1 font-medium text-ink">
                {item.title}
              </li>
            </ol>
          </nav>

          <article className="mx-auto max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge
                variant={
                  item.category === "Pengumuman" ? "accent-soft" : "primary-soft"
                }
              >
                {item.category}
              </Badge>
              <span className="text-sm font-medium text-muted">
                {item.dateLabel}
              </span>
            </div>

            <h1 className="font-heading text-[clamp(1.75rem,3.8vw,2.75rem)] leading-[1.15] font-extrabold tracking-tight text-ink">
              {item.title}
            </h1>

            <p className="text-base leading-relaxed font-medium text-muted md:text-lg">
              {item.excerpt}
            </p>
          </article>
        </Container>
      </Section>

      <Section surface="surface" compact>
        <Container className="space-y-12">
          <div className="mx-auto max-w-3xl space-y-8">
            {item.image && (
              <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-primary-soft/40">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  priority
                  fetchPriority="high"
                  className="aspect-[16/9] w-full object-cover object-center"
                />
              </div>
            )}

            <div className="space-y-5 text-base leading-relaxed text-ink md:text-lg">
              {item.content.map((paragraph, idx) => (
                <p key={`${idx}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <Link
                href="/kabar"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <ArrowLeft
                  className="h-4 w-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>Kembali ke semua kabar</span>
              </Link>

              {item.actionLink && (
                <ButtonLink href={item.actionLink.href} variant="primary">
                  <span>{item.actionLink.label}</span>
                  <ArrowRight
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </ButtonLink>
              )}
            </div>
          </div>

          {otherItems.length > 0 && (
            <div className="mx-auto max-w-3xl space-y-5 border-t border-line pt-10">
              <h2 className="font-heading text-xl font-bold text-ink">
                Kabar &amp; Informasi Lainnya
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {otherItems.map((other) => (
                  <Card key={other.slug} interactive className="space-y-2 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="primary-soft">{other.category}</Badge>
                      <span className="text-xs text-muted">
                        {other.dateLabel}
                      </span>
                    </div>
                    <h3 className="font-heading text-base font-bold text-ink">
                      <Link
                        href={`/kabar/${other.slug}`}
                        className="hover:text-primary hover:underline"
                      >
                        {other.title}
                      </Link>
                    </h3>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </Container>
      </Section>

      <ClosingCTA
        eyebrow={closingCta.eyebrow}
        headline={closingCta.headline}
        description={closingCta.description}
        primaryLabel={closingCta.primaryCtaLabel}
        secondaryLabel={closingCta.secondaryCtaLabel}
        officialWaNumber={contacts.officialWhatsapp.waNumber}
        psbFormBaseUrl={psb.formUrl}
      />
    </main>
  );
}
