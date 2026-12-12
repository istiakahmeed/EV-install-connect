import { DEMO_INSTALLERS } from "@/lib/data/installers";
import { UK_CITIES } from "@/lib/data/locations";
import { EDITORIAL_GUIDES } from "@/lib/data/guides";
import { CHARGER_BRANDS, SERVICE_CATEGORIES } from "@/lib/data/catalog";
import { extractPostcodeArea } from "@/lib/utils/postcode";
import type {
  ChargerBrandSlug,
  InstallerRecord,
  InstallerSearchParams,
  InstallerSearchResult,
  ServiceCategorySlug,
} from "@/types/installer";
import type { CityLocation } from "@/types/location";
import type { GuideArticle } from "@/types/guide";

/**
 * Decoupled repository layer.
 * In production, swap these functions to query PostgreSQL / Payload CMS
 * without modifying any UI component or page contract.
 */

export async function getAllInstallers(): Promise<InstallerRecord[]> {
  return DEMO_INSTALLERS;
}

export async function getSponsoredInstallers(): Promise<InstallerRecord[]> {
  return DEMO_INSTALLERS.filter((installer) => installer.isSponsored);
}

export async function getInstallerBySlug(
  slug: string
): Promise<InstallerRecord | null> {
  return DEMO_INSTALLERS.find((i) => i.slug === slug) ?? null;
}

export async function getRelatedInstallers(
  installer: InstallerRecord,
  limit = 3
): Promise<InstallerRecord[]> {
  const sameCity = DEMO_INSTALLERS.filter(
    (item) => item.id !== installer.id && item.citySlug === installer.citySlug
  );
  const sameRegion = DEMO_INSTALLERS.filter(
    (item) =>
      item.id !== installer.id &&
      item.citySlug !== installer.citySlug &&
      item.region === installer.region
  );
  return [...sameCity, ...sameRegion].slice(0, limit);
}

function verificationScore(installer: InstallerRecord): number {
  let score = 0;
  if (installer.verification.certificationIndependentlyVerified) score += 4;
  if (installer.verification.companyRegistrationChecked) score += 2;
  if (installer.verification.companyClaimed) score += 1;
  if (installer.verification.contactDetailsConfirmed) score += 1;
  return score;
}

export async function searchInstallers(
  params: InstallerSearchParams = {}
): Promise<InstallerSearchResult> {
  const {
    query = "",
    city = "",
    service = "",
    brand = "",
    segment = "",
    verifiedOnly = false,
    sort = "relevance",
    page = 1,
    pageSize = 9,
  } = params;

  const trimmedQuery = query.trim().toLowerCase();
  const postcodeArea = extractPostcodeArea(query);

  let results = [...DEMO_INSTALLERS];

  if (city) {
    const cityLower = city.toLowerCase();
    results = results.filter((item) => item.citySlug === cityLower);
  }

  if (service) {
    results = results.filter((item) =>
      item.services.includes(service as ServiceCategorySlug)
    );
  }

  if (brand) {
    results = results.filter((item) =>
      item.chargerBrands.includes(brand as ChargerBrandSlug)
    );
  }

  if (segment) {
    results = results.filter((item) => item.segments.includes(segment));
  }

  if (verifiedOnly) {
    results = results.filter(
      (item) => item.verification.certificationIndependentlyVerified
    );
  }

  if (trimmedQuery) {
    results = results.filter((item) => {
      if (
        postcodeArea &&
        item.postcodeAreas.some(
          (area) => area.toUpperCase() === postcodeArea.toUpperCase()
        )
      ) {
        return true;
      }
      const haystack = [
        item.name,
        item.cityName,
        item.region,
        item.shortDescription,
        ...item.serviceAreas,
        ...item.postcodeAreas,
        ...item.chargerBrands,
        ...item.services,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(trimmedQuery);
    });
  }

  results.sort((a, b) => {
    if (sort === "name_asc") {
      return a.name.localeCompare(b.name);
    }
    if (sort === "recently_updated") {
      return b.lastUpdatedAt.localeCompare(a.lastUpdatedAt);
    }
    if (sort === "verified_first") {
      const diff = verificationScore(b) - verificationScore(a);
      if (diff !== 0) return diff;
      return b.lastUpdatedAt.localeCompare(a.lastUpdatedAt);
    }
    // Relevance: verified first, then updated date
    const diff = verificationScore(b) - verificationScore(a);
    if (diff !== 0) return diff;
    return b.lastUpdatedAt.localeCompare(a.lastUpdatedAt);
  });

  const total = results.length;
  const safePageSize = Math.max(1, Math.min(pageSize, 24));
  const totalPages = Math.max(1, Math.ceil(total / safePageSize));
  const safePage = Math.max(1, Math.min(page, totalPages));
  const start = (safePage - 1) * safePageSize;

  return {
    items: results.slice(start, start + safePageSize),
    total,
    page: safePage,
    pageSize: safePageSize,
    totalPages,
  };
}

export async function getAllCities(): Promise<CityLocation[]> {
  return UK_CITIES;
}

export async function getCityBySlug(slug: string): Promise<CityLocation | null> {
  return UK_CITIES.find((c) => c.slug === slug.toLowerCase()) ?? null;
}

export async function getInstallersForCity(
  citySlug: string
): Promise<InstallerRecord[]> {
  return DEMO_INSTALLERS.filter((i) => i.citySlug === citySlug.toLowerCase());
}

export async function isCityIndexable(city: CityLocation): Promise<boolean> {
  const installers = await getInstallersForCity(city.slug);
  return installers.length >= city.minInstallersForIndex;
}

export async function getIndexableCities(): Promise<
  Array<{ city: CityLocation; installerCount: number }>
> {
  const entries = await Promise.all(
    UK_CITIES.map(async (city) => {
      const installers = await getInstallersForCity(city.slug);
      return { city, installerCount: installers.length };
    })
  );
  return entries.filter(
    (entry) => entry.installerCount >= entry.city.minInstallersForIndex
  );
}

export async function getAllGuides(): Promise<GuideArticle[]> {
  return EDITORIAL_GUIDES;
}

export async function getGuideBySlug(slug: string): Promise<GuideArticle | null> {
  return EDITORIAL_GUIDES.find((g) => g.slug === slug) ?? null;
}

export interface QuoteMatchInput {
  postcode: string;
  installationType: string;
  preferredBrand?: string;
  preferredInstallerSlug?: string;
}

export async function matchInstallersForQuote(
  input: QuoteMatchInput
): Promise<InstallerRecord[]> {
  const area = extractPostcodeArea(input.postcode);
  const isCommercial =
    input.installationType === "workplace-commercial" ||
    input.installationType === "fleet-depot";

  const scored = DEMO_INSTALLERS.map((installer) => {
    let score = 0;
    if (
      input.preferredInstallerSlug &&
      installer.slug === input.preferredInstallerSlug
    ) {
      score += 100;
    }
    if (
      area &&
      installer.postcodeAreas.some(
        (p) => p.toUpperCase() === area.toUpperCase()
      )
    ) {
      score += 20;
    }
    if (isCommercial && installer.segments.includes("commercial")) {
      score += 10;
    }
    if (!isCommercial && installer.segments.includes("residential")) {
      score += 10;
    }
    if (
      input.preferredBrand &&
      input.preferredBrand !== "no-preference" &&
      installer.chargerBrands.includes(input.preferredBrand as ChargerBrandSlug)
    ) {
      score += 8;
    }
    if (installer.verification.certificationIndependentlyVerified) {
      score += 5;
    }
    return { installer, score };
  });

  return scored
    .filter((entry) => entry.score >= 15)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((entry) => entry.installer);
}

export function getSearchSuggestionsData() {
  return {
    cities: UK_CITIES.map((c) => ({
      slug: c.slug,
      name: c.name,
      region: c.region,
      postcodeSample: c.postcodeAreas.slice(0, 3).join(", "),
    })),
    services: SERVICE_CATEGORIES.map((s) => ({
      slug: s.slug,
      name: s.shortName,
    })),
    brands: CHARGER_BRANDS.map((b) => ({
      slug: b.slug,
      name: b.name,
    })),
  };
}
