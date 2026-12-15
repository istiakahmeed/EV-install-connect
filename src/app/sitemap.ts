import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import {
  getAllGuides,
  getIndexableCities,
  getLiveInstallerSitemapEntries,
} from "@/lib/data/repository";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cities, guides, installers] = await Promise.all([
    getIndexableCities(),
    getAllGuides(),
    getLiveInstallerSitemapEntries(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.domain}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${siteConfig.domain}/installers`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteConfig.domain}/compare`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.domain}/ev-charger-installers`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.domain}/guides`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.domain}/for-installers`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.domain}/request-a-quote`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.domain}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.domain}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteConfig.domain}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteConfig.domain}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const cityRoutes: MetadataRoute.Sitemap = cities.map(({ city }) => ({
    url: `${siteConfig.domain}/ev-charger-installers/${city.slug}`,
    lastModified: new Date(city.lastReviewedAt),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const guideRoutes: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${siteConfig.domain}/guides/${guide.slug}`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Only include non-demo live business profiles in production XML sitemap
  const installerRoutes: MetadataRoute.Sitemap = installers.map((installer) => ({
    url: `${siteConfig.domain}/installers/${installer.slug}`,
    lastModified: new Date(installer.lastUpdatedAt),
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...cityRoutes, ...guideRoutes, ...installerRoutes];
}
