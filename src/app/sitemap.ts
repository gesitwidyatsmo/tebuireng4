import type { MetadataRoute } from "next";
import { KABAR_ITEMS } from "@/data/kabar";
import { SITE } from "@/data/site";
import { UNITS } from "@/data/units";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const unitRoutes: MetadataRoute.Sitemap = UNITS.map((unit) => ({
    url: `${SITE.url}/jenjang/${unit.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const kabarRoutes: MetadataRoute.Sitemap = KABAR_ITEMS.map((item) => ({
    url: `${SITE.url}/kabar/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.65,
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
      url: `${SITE.url}/profil/legalitas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE.url}/kepesantrenan`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/galeri`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE.url}/kabar`,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    ...kabarRoutes,
    {
      url: `${SITE.url}/kontak`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
  ];
}
