import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "ClaudeBot",
  "Applebot-Extended",
];

// Block admin/API paths and parameterized form/filter URLs that multiply 5,500+
// installer listings into duplicate uncached crawl traps.
const DISALLOW_RULES = [
  "/api/",
  "/admin",
  "/dashboard",
  "/request-a-quote?*",
  "/for-installers?*",
  "/compare?*",
  "/installers?*",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW_RULES,
      },
      ...AI_AND_SEARCH_BOTS.map((bot) => ({
        userAgent: bot,
        allow: [
          "/",
          "/guides",
          "/ev-charger-installers",
          "/installers",
          "/compare",
          "/llms.txt",
          "/llms-full.txt",
          "/feed.xml",
        ],
        disallow: DISALLOW_RULES,
      })),
    ],
    sitemap: `${siteConfig.domain}/sitemap.xml`,
    host: siteConfig.domain,
  };
}
