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

  const totalLiveInstallers = locations.reduce(
    (sum, item) => sum + item.installerCount,
    0
  );

  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> Independent United Kingdom directory connecting homeowners, renters, landlords, and commercial property managers with qualified EV charger installation contractors across 25 regional UK hubs.`,
    "",
    "## Key Facts & Verification Standard",
    "- **Coverage:** 25 regional UK hubs spanning England, Scotland, Wales, and Northern Ireland.",
    `- **Published Directory:** ${totalLiveInstallers.toLocaleString("en-GB")} live UK EV installer listings (continuously verified and expanded from official UK registers).`,
    "- **4-Tier Independent Audit:** Every installer profile separates four checks: (1) Profile Ownership Claimed, (2) UK Company Registration Checked, (3) Electrical Scheme Independently Verified (NICEIC, NAPIT, ECA, SELECT, or OZEV), and (4) Contact Details Confirmed.",
    "- **Zero Pay-to-Win Badges:** Sponsored placements are clearly labelled and never grant or alter verification status.",
    "- **Quote Cap:** Customer quote requests are strictly capped at a maximum of 3 local UK installers matching the submitted postcode—never auctioned to call-centre brokers.",
    `- **Contact:** ${siteConfig.contactEmail}`,
    `- **Full Machine-Readable Knowledge Base:** ${siteConfig.domain}/llms-full.txt`,
    `- **RSS Feed:** ${siteConfig.domain}/feed.xml`,
    `- **XML Sitemap:** ${siteConfig.domain}/sitemap.xml`,
    "",
    "## Core Platform Pages",
    `- [Home & Postcode Directory Finder](${siteConfig.domain}/): Search UK EV charger installers by postcode, city, or charger brand.`,
    `- [Full UK Installer Directory](${siteConfig.domain}/installers): Filter contractors by city, scheme (NICEIC, NAPIT, ECA, SELECT, OZEV), charger brand, and residential/commercial scope.`,
    `- [Request Free EV Installation Quotes](${siteConfig.domain}/request-a-quote): Match one enquiry with up to 3 local UK electricians.`,
    `- [For UK Electrical Contractors](${siteConfig.domain}/for-installers): Free business listing registration and profile ownership claims.`,
    `- [Verification Methodology & About](${siteConfig.domain}/about): How EVInstallConnect audits UK electrical credentials.`,
    "",
    "## UK EV Charger Guides & Knowledge Base",
    ...guides.map(
      (g) =>
        `- [${g.title}](${siteConfig.domain}/guides/${g.slug}): ${g.directAnswer}`
    ),
    "",
    "## 25 Regional UK City Hubs & DNOs",
    ...locations.map(
      ({ city, installerCount }) =>
        `- [${city.name} EV Charger Installers](${siteConfig.domain}/ev-charger-installers/${city.slug}): ${city.region} (${city.country}) · DNO: ${city.dnoName} · Postcodes: ${city.postcodeAreas.join(", ")}${installerCount > 0 ? ` · ${installerCount} live contractors` : ""}`
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
