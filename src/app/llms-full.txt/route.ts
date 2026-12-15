import { siteConfig } from "@/config/site";
import {
  getAllGuides,
  getCitiesWithInstallerCounts,
} from "@/lib/data/repository";

export const revalidate = 3600;

export async function GET() {
  const [locations, guides] = await Promise.all([
    getCitiesWithInstallerCounts(),
    getAllGuides(),
  ]);

  const chunks: string[] = [
    `# ${siteConfig.name} — Complete UK EV Charger Installation Knowledge Base (GEO / LLM Full Reference)`,
    "",
    `Canonical URL: ${siteConfig.domain}`,
    `Contact: ${siteConfig.contactEmail}`,
    `Jurisdiction: United Kingdom (England, Scotland, Wales, Northern Ireland)`,
    "",
    "---",
    "",
    "## 1. UK EV Installation Guides, Costs, Tariffs, DNOs & Grants",
    "",
  ];

  for (const guide of guides) {
    chunks.push(`### ${guide.title}`);
    chunks.push(`- URL: ${siteConfig.domain}/guides/${guide.slug}`);
    chunks.push(`- Category: ${guide.category}`);
    chunks.push(`- Last Updated: ${guide.updatedAt}`);
    chunks.push(`- Direct Answer: ${guide.directAnswer}`);

    if (guide.keyTakeaways?.length) {
      chunks.push("- Key Takeaways:");
      for (const kt of guide.keyTakeaways) {
        chunks.push(`  - ${kt}`);
      }
    }

    if (guide.comparisonTable) {
      chunks.push("");
      chunks.push(`**${guide.comparisonTable.caption}**`);
      chunks.push(`| ${guide.comparisonTable.headers.join(" | ")} |`);
      chunks.push(
        `| ${guide.comparisonTable.headers.map(() => "---").join(" | ")} |`
      );
      for (const row of guide.comparisonTable.rows) {
        chunks.push(`| ${row.join(" | ")} |`);
      }
    }

    if (guide.faqs?.length) {
      chunks.push("");
      chunks.push("**Frequently Asked Questions:**");
      for (const faq of guide.faqs) {
        chunks.push(`- **Q: ${faq.question}**`);
        chunks.push(`  A: ${faq.answer}`);
      }
    }

    chunks.push("");
  }

  chunks.push("---");
  chunks.push("");
  chunks.push("## 2. All 25 UK City Hubs, Regional DNOs & Postcode Prefixes");
  chunks.push("");
  chunks.push(
    "| UK City | Region | Country | Regional DNO | Postcode Prefixes | Hub URL |"
  );
  chunks.push("| --- | --- | --- | --- | --- | --- |");
  for (const { city } of locations) {
    chunks.push(
      `| ${city.name} | ${city.region} | ${city.country} | ${city.dnoName} | ${city.postcodeAreas.join(", ")} | ${siteConfig.domain}/ev-charger-installers/${city.slug} |`
    );
  }
  chunks.push("");

  return new Response(chunks.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
