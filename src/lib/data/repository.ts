import { siteConfig } from "@/config/site";
import { EDITORIAL_GUIDES } from "@/lib/data/guides";
import { UK_CITIES } from "@/lib/data/locations";
import { CHARGER_BRANDS, SERVICE_CATEGORIES } from "@/lib/data/catalog";
import { getPrisma } from "@/lib/db/prisma";
import {
  mapCityRowToLocation,
  mapInstallerRowToRecord,
} from "@/lib/db/mappers";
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

const CITY_DISPLAY_ORDER = new Map(
  UK_CITIES.map((city, idx) => [city.slug, idx])
);

const INSTALLER_INCLUDE = {
  certifications: true,
  reviews: true,
} as const;

/**
 * Prisma-backed repository layer.
 * Runs against local SQLite (`@prisma/adapter-better-sqlite3`) in local dev
 * and Cloudflare D1 (`@prisma/adapter-d1`) in Cloudflare Workers / D1 HTTP mode.
 */

export async function getAllInstallers(): Promise<InstallerRecord[]> {
  const prisma = await getPrisma();
  const rows = await prisma.installer.findMany({
    include: INSTALLER_INCLUDE,
    orderBy: [
      { certificationIndependentlyVerified: "desc" },
      { lastUpdatedAt: "desc" },
      { name: "asc" },
    ],
  });
  return rows.map(mapInstallerRowToRecord);
}

export async function getSponsoredInstallers(): Promise<InstallerRecord[]> {
  const prisma = await getPrisma();
  const rows = await prisma.installer.findMany({
    where: { isSponsored: true },
    include: INSTALLER_INCLUDE,
    orderBy: { lastUpdatedAt: "desc" },
  });
  return rows.map(mapInstallerRowToRecord);
}

export async function getInstallerBySlug(
  slug: string
): Promise<InstallerRecord | null> {
  const prisma = await getPrisma();
  const row = await prisma.installer.findUnique({
    where: { slug },
    include: INSTALLER_INCLUDE,
  });
  return row ? mapInstallerRowToRecord(row) : null;
}

export async function getRelatedInstallers(
  installer: InstallerRecord,
  limit = 3
): Promise<InstallerRecord[]> {
  const prisma = await getPrisma();
  const [sameCity, sameRegion] = await Promise.all([
    prisma.installer.findMany({
      where: {
        id: { not: installer.id },
        citySlug: installer.citySlug,
      },
      include: INSTALLER_INCLUDE,
      take: limit,
    }),
    prisma.installer.findMany({
      where: {
        id: { not: installer.id },
        citySlug: { not: installer.citySlug },
        region: installer.region,
      },
      include: INSTALLER_INCLUDE,
      take: limit,
    }),
  ]);

  return [...sameCity, ...sameRegion]
    .slice(0, limit)
    .map(mapInstallerRowToRecord);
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

  const prisma = await getPrisma();
  const rows = await prisma.installer.findMany({
    where: {
      ...(city ? { citySlug: city.toLowerCase() } : {}),
      ...(verifiedOnly ? { certificationIndependentlyVerified: true } : {}),
    },
    include: INSTALLER_INCLUDE,
  });

  let results = rows.map(mapInstallerRowToRecord);

  const trimmedQuery = query.trim().toLowerCase();
  const postcodeArea = extractPostcodeArea(query);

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
  const prisma = await getPrisma();
  const rows = await prisma.city.findMany();
  return rows
    .map(mapCityRowToLocation)
    .sort((a, b) => {
      const orderA = CITY_DISPLAY_ORDER.get(a.slug) ?? 999;
      const orderB = CITY_DISPLAY_ORDER.get(b.slug) ?? 999;
      if (orderA !== orderB) return orderA - orderB;
      return a.name.localeCompare(b.name);
    });
}

export async function getCityBySlug(
  slug: string
): Promise<CityLocation | null> {
  const prisma = await getPrisma();
  const row = await prisma.city.findUnique({
    where: { slug: slug.toLowerCase() },
  });
  return row ? mapCityRowToLocation(row) : null;
}

export async function getInstallersForCity(
  citySlug: string
): Promise<InstallerRecord[]> {
  const prisma = await getPrisma();
  const rows = await prisma.installer.findMany({
    where: { citySlug: citySlug.toLowerCase() },
    include: INSTALLER_INCLUDE,
    orderBy: [
      { certificationIndependentlyVerified: "desc" },
      { lastUpdatedAt: "desc" },
    ],
  });
  return rows.map(mapInstallerRowToRecord);
}

export async function isCityIndexable(city: CityLocation): Promise<boolean> {
  const prisma = await getPrisma();
  const count = await prisma.installer.count({
    where: {
      citySlug: city.slug,
      isDemoRecord: false,
    },
  });
  return count >= city.minInstallersForIndex;
}

export async function getCitiesWithInstallerCounts(): Promise<
  Array<{ city: CityLocation; installerCount: number }>
> {
  const prisma = await getPrisma();
  const rows = await prisma.city.findMany({
    include: {
      _count: {
        select: {
          installers: siteConfig.isDemoMode
            ? true
            : { where: { isDemoRecord: false } },
        },
      },
    },
  });

  return rows
    .map((row) => ({
      city: mapCityRowToLocation(row),
      installerCount: row._count.installers,
    }))
    .sort((a, b) => {
      const orderA = CITY_DISPLAY_ORDER.get(a.city.slug) ?? 999;
      const orderB = CITY_DISPLAY_ORDER.get(b.city.slug) ?? 999;
      if (orderA !== orderB) return orderA - orderB;
      return a.city.name.localeCompare(b.city.name);
    });
}

export async function getIndexableCities(): Promise<
  Array<{ city: CityLocation; installerCount: number }>
> {
  const prisma = await getPrisma();
  const rows = await prisma.city.findMany({
    include: {
      _count: {
        select: {
          installers: { where: { isDemoRecord: false } },
        },
      },
    },
  });

  return rows
    .map((row) => ({
      city: mapCityRowToLocation(row),
      installerCount: row._count.installers,
    }))
    .filter((entry) => entry.installerCount >= entry.city.minInstallersForIndex)
    .sort((a, b) => {
      const orderA = CITY_DISPLAY_ORDER.get(a.city.slug) ?? 999;
      const orderB = CITY_DISPLAY_ORDER.get(b.city.slug) ?? 999;
      if (orderA !== orderB) return orderA - orderB;
      return a.city.name.localeCompare(b.city.name);
    });
}

export async function getAllGuides(): Promise<GuideArticle[]> {
  return EDITORIAL_GUIDES;
}

export async function getGuideBySlug(
  slug: string
): Promise<GuideArticle | null> {
  return EDITORIAL_GUIDES.find((g) => g.slug === slug) ?? null;
}

export interface QuoteMatchInput {
  postcode: string;
  installationType: string;
  preferredBrand?: string;
  preferredInstallerSlug?: string;
}

export interface ScoredInstallerMatch {
  installer: InstallerRecord;
  score: number;
}

export async function scoreInstallersForQuote(
  input: QuoteMatchInput
): Promise<ScoredInstallerMatch[]> {
  const allInstallers = (await getAllInstallers()).filter(
    (installer) => siteConfig.isDemoMode || !installer.isDemoRecord
  );
  const area = extractPostcodeArea(input.postcode);
  const isCommercial =
    input.installationType === "workplace-commercial" ||
    input.installationType === "fleet-depot";

  const scored = allInstallers.map((installer) => {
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
    .slice(0, 3);
}

export async function matchInstallersForQuote(
  input: QuoteMatchInput
): Promise<InstallerRecord[]> {
  const scored = await scoreInstallersForQuote(input);
  return scored.map((entry) => entry.installer);
}

export function getSearchSuggestionsData(cities: CityLocation[] = UK_CITIES) {
  return {
    cities: cities.map((c) => ({
      slug: c.slug,
      name: c.name,
      region: c.region,
      dnoName: c.dnoName,
      postcodeAreas: c.postcodeAreas,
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
