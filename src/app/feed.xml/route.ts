import { siteConfig } from "@/config/site";
import { getAllGuides } from "@/lib/data/repository";

export const revalidate = 3600;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const guides = await getAllGuides();
  const buildDate = new Date().toUTCString();

  const itemsXml = guides
    .map((guide) => {
      const url = `${siteConfig.domain}/guides/${guide.slug}`;
      const pubDate = new Date(guide.updatedAt || guide.publishedAt).toUTCString();
      return `    <item>
      <title>${escapeXml(guide.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(guide.category)}</category>
      <description>${escapeXml(`${guide.directAnswer} ${guide.excerpt}`)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${siteConfig.name} — UK EV Charger Installation Guides`)}</title>
    <link>${escapeXml(`${siteConfig.domain}/guides`)}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>en-GB</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${escapeXml(`${siteConfig.domain}/feed.xml`)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
