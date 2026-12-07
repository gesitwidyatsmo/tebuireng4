import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { UNITS } from "@/data/units";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const unitRoutes: MetadataRoute.Sitemap = UNITS.map((unit) => ({
    url: `${SITE.url}/jenjang/${unit.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    {
      url: SITE.url,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE.url}/psb`,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...unitRoutes,
    {
      url: `${SITE.url}/profil`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE.url}/kontak`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
  ];
}
