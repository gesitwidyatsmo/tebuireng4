import type { MetadataRoute } from "next";
import {
  getPublishedKabarPosts,
  getSiteContent,
  getUnitsData,
} from "@/lib/repositories/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [siteBundle, units, kabarPosts] = await Promise.all([
    getSiteContent(),
    getUnitsData(),
    getPublishedKabarPosts(),
  ]);

  const baseUrl = siteBundle.site.url;

  const unitRoutes: MetadataRoute.Sitemap = units.map((unit) => ({
    url: `${baseUrl}/jenjang/${unit.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const kabarRoutes: MetadataRoute.Sitemap = kabarPosts.map((item) => ({
    url: `${baseUrl}/kabar/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/psb`,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...unitRoutes,
    {
      url: `${baseUrl}/profil`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/profil/legalitas`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/kepesantrenan`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/galeri`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/kabar`,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    ...kabarRoutes,
    {
      url: `${baseUrl}/kontak`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
  ];
}
