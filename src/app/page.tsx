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
import { LiveDirectoryExplorer } from "@/components/home/LiveDirectoryExplorer";
import { FeaturedInstallers } from "@/components/home/FeaturedInstallers";
import { InstallationPlanner } from "@/components/home/InstallationPlanner";
import { BrandComparator } from "@/components/home/BrandComparator";
import { GuidesPreview } from "@/components/home/GuidesPreview";
import { TrustAndInstallerSplit } from "@/components/home/TrustAndInstallerSplit";
import { HomeFaq, type FaqItem } from "@/components/home/HomeFaq";

export const metadata: Metadata = {
  title: "Find Trusted UK EV Charger Installers | EVInstallConnect",
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

const HOME_FAQS: FaqItem[] = [
  {
    question: "How does EVInstallConnect work for homeowners and businesses?",
    answer:
      "You can search the directory by UK city, postcode, service type, or charger brand to compare local installers and their verification status. When ready, submit a single quote request and we match your enquiry with relevant installers covering your postcode.",
  },
  {
    question: "Are installers on EVInstallConnect independently verified?",
    answer:
      "Each profile displays four separate checks: whether the company has claimed its profile, whether UK company registration was checked, whether electrical certifications (such as NICEIC, NAPIT, ECA, SELECT, or OZEV) were independently checked against official registers, and whether contact details are confirmed.",
  },
  {
    question: "Is it free to request EV charger installation quotes?",
    answer:
      "Yes. Requesting quotes through EVInstallConnect is free for homeowners, landlords, and commercial property managers, with no obligation to proceed with any installer.",
  },
  {
    question: "How do sponsored listings differ from verified listings?",
    answer:
      "When sponsored placements are active, they are visibly labelled 'Sponsored'. Paying for visibility never grants an independent certification badge or alters an installer's verification record.",
  },
  {
    question: "What qualifications should I look for in a UK EV charger installer?",
    answer:
      "Look for a registered electrician under NICEIC, NAPIT, ECA, or SELECT (in Scotland), qualified to BS 7671 (18th Edition) with a recognised EV charging installation qualification (such as City & Guilds 2921), plus OZEV authorisation if you are claiming a UK Government grant.",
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
    postcodeAreas: c.postcodeAreas,
  }));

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
      <LiveDirectoryExplorer
        installers={allInstallers}
        cities={allCities.map((c) => ({
          slug: c.slug,
          name: c.name,
          dnoName: c.dnoName,
          count: allInstallers.filter((i) => i.citySlug === c.slug).length,
        }))}
      />
      <FeaturedInstallers installers={sponsoredInstallers} />
      <InstallationPlanner />
      <BrandComparator />
      <GuidesPreview guides={guides} />
      <TrustAndInstallerSplit />
      <HomeFaq
        description="Straightforward answers on comparing installers, verification checks, and requesting quotes."
        faqs={HOME_FAQS}
      />
    </>
  );
}
