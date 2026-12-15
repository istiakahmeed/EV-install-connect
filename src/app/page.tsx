import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import {
  getAllCities,
  getAllGuides,
  getAllInstallers,
  getSearchSuggestionsData,
  getSponsoredInstallers,
} from "@/lib/data/repository";
import {
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/home/Hero";
import { WhyWeBuiltThis } from "@/components/home/WhyWeBuiltThis";
import { LiveDirectoryExplorer } from "@/components/home/LiveDirectoryExplorer";
import { FeaturedInstallers } from "@/components/home/FeaturedInstallers";
import { InstallationPlanner } from "@/components/home/InstallationPlanner";
import { BrandComparator } from "@/components/home/BrandComparator";
import { TrustAndInstallerSplit } from "@/components/home/TrustAndInstallerSplit";
import { GuidesPreview } from "@/components/home/GuidesPreview";
import { HomeFaq, type FaqItem } from "@/components/home/HomeFaq";
import { InstallerCta } from "@/components/home/InstallerCta";
import type { ChargerBrandSlug } from "@/types/installer";

export const revalidate = 300;

export const metadata: Metadata = {
  title: {
    absolute: "Find Trusted UK EV Charger Installers | EVInstallConnect",
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

const HOME_FAQS: FaqItem[] = [
  {
    question: "How does EVInstallConnect work?",
    answer:
      "Search by UK postcode, city, or charger brand to compare local installers. When ready, send one quote request to match with up to 3 installers covering your area.",
  },
  {
    question: "How are installers verified?",
    answer:
      "Every profile separates four checks: profile ownership, UK company registration, official electrical scheme status (NICEIC, NAPIT, ECA, SELECT, or OZEV), and direct contact details.",
  },
  {
    question: "Is requesting quotes free?",
    answer:
      "Yes—it is completely free for homeowners, landlords, and businesses, with no obligation to book.",
  },
  {
    question: "Do sponsored listings get verified badges?",
    answer:
      "Never. Paid placements are clearly labelled 'Sponsored' and never grant or change verification status.",
  },
  {
    question: "What qualifications should a UK EV installer have?",
    answer:
      "Look for registration with NICEIC, NAPIT, ECA, or SELECT (Scotland), BS 7671 18th Edition wiring compliance, and OZEV authorisation if claiming a government grant.",
  },
];

export default async function HomePage() {
  const [allCities, allInstallers, sponsoredInstallers, guides] =
    await Promise.all([
      getAllCities(),
      getAllInstallers(),
      getSponsoredInstallers(),
      getAllGuides(),
    ]);

  const suggestions = getSearchSuggestionsData(allCities);
  const dnoLookup = allCities.map((c) => ({
    slug: c.slug,
    name: c.name,
    dnoName: c.dnoName,
    dnoNote: c.dnoNote,
    postcodeAreas: c.postcodeAreas,
  }));

  const brandCounts: Partial<Record<ChargerBrandSlug, number>> = {};
  const cityCounts = new Map<string, number>();
  const previewByCity = new Map<string, typeof allInstallers>();

  for (const installer of allInstallers) {
    for (const brand of installer.chargerBrands) {
      brandCounts[brand] = (brandCounts[brand] ?? 0) + 1;
    }
    cityCounts.set(
      installer.citySlug,
      (cityCounts.get(installer.citySlug) ?? 0) + 1
    );
    const list = previewByCity.get(installer.citySlug) ?? [];
    if (list.length < 4) {
      list.push(installer);
      previewByCity.set(installer.citySlug, list);
    }
  }

  const previewInstallers = [...previewByCity.values()].flat();

  return (
    <>
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildWebSiteJsonLd()} />
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />

      <Hero
        cities={suggestions.cities}
        services={suggestions.services}
        dnoLookup={dnoLookup}
      />

      <WhyWeBuiltThis />

      <LiveDirectoryExplorer
        installers={previewInstallers}
        totalInstallersCount={allInstallers.length}
        cities={allCities.map((c) => ({
          slug: c.slug,
          name: c.name,
          region: c.region,
          dnoName: c.dnoName,
          dnoNote: c.dnoNote,
          postcodeAreas: c.postcodeAreas,
          count: cityCounts.get(c.slug) ?? 0,
        }))}
      />

      <FeaturedInstallers installers={sponsoredInstallers} />

      <InstallationPlanner />

      <BrandComparator brandCounts={brandCounts} />

      <TrustAndInstallerSplit />

      <GuidesPreview guides={guides} />

      <HomeFaq
        description="Straightforward answers on comparing installers, verification checks, and requesting quotes."
        faqs={HOME_FAQS}
      />

      <InstallerCta />
    </>
  );
}
