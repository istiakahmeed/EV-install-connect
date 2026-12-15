import type {
  Certification as PrismaCertification,
  City as PrismaCity,
  Installer as PrismaInstaller,
  Review as PrismaReview,
} from "@/generated/prisma/client";
import type {
  BusinessSegment,
  CertificationItem,
  ChargerBrandSlug,
  GenuineReview,
  InstallerRecord,
  ServiceCategorySlug,
} from "@/types/installer";
import type { CityLocation } from "@/types/location";

export type InstallerWithRelations = PrismaInstaller & {
  certifications: PrismaCertification[];
  reviews?: PrismaReview[];
};

function parseJsonArray<T>(raw: string, fallback: T[] = []): T[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

export function mapCityRowToLocation(row: PrismaCity): CityLocation {
  return {
    slug: row.slug,
    name: row.name,
    region: row.region,
    country: row.country as CityLocation["country"],
    postcodeAreas: parseJsonArray<string>(row.postcodeAreasJson),
    dnoName: row.dnoName,
    dnoNote: row.dnoNote,
    h1: row.h1,
    metaTitle: row.metaTitle,
    metaDescription: row.metaDescription,
    intro: row.intro,
    localConsiderations: parseJsonArray<string>(row.localConsiderationsJson),
    customerGuidance: parseJsonArray<string>(row.customerGuidanceJson),
    nearbyCitySlugs: parseJsonArray<string>(row.nearbyCitySlugsJson),
    faqs: parseJsonArray<CityLocation["faqs"][number]>(row.faqsJson),
    minInstallersForIndex: row.minInstallersForIndex,
    lastReviewedAt: row.lastReviewedAt,
  };
}

export function mapInstallerRowToRecord(
  row: InstallerWithRelations
): InstallerRecord {
  const certifications: CertificationItem[] = row.certifications.map((cert) => ({
    code: cert.code as CertificationItem["code"],
    label: cert.label,
    issuingBody: cert.issuingBody,
    verificationState:
      cert.verificationState === "independently_verified"
        ? "independently_verified"
        : cert.verificationState === "pending_review"
          ? "pending_review"
          : "self_declared",
    verifiedAt: cert.verifiedAt ?? undefined,
  }));

  const reviews: GenuineReview[] = (row.reviews ?? []).map((rev) => ({
    id: rev.id,
    authorName: rev.authorName,
    source: rev.source,
    rating: rev.rating,
    comment: rev.comment,
    publishedAt: rev.publishedAt,
  }));

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    isDemoRecord: row.isDemoRecord,
    monogram: row.monogram,
    shortDescription: row.shortDescription,
    description: row.description,
    citySlug: row.citySlug,
    cityName: row.cityName,
    region: row.region,
    postcodeAreas: parseJsonArray<string>(row.postcodeAreasJson),
    serviceAreas: parseJsonArray<string>(row.serviceAreasJson),
    segments: parseJsonArray<BusinessSegment>(row.segmentsJson),
    services: parseJsonArray<ServiceCategorySlug>(row.servicesJson),
    chargerBrands: parseJsonArray<ChargerBrandSlug>(row.chargerBrandsJson),
    certifications,
    verification: {
      companyClaimed: row.companyClaimed,
      companyRegistrationChecked: row.companyRegistrationChecked,
      certificationIndependentlyVerified: row.certificationIndependentlyVerified,
      contactDetailsConfirmed: row.contactDetailsConfirmed,
      lastVerifiedAt: row.lastVerifiedAt,
    },
    registrationNote: row.registrationNote,
    contact: {
      websiteUrl: row.websiteUrl,
      phoneDisplay: row.phoneDisplay,
      emailDisplay: row.emailDisplay,
    },
    openingHours: row.openingHoursSummary
      ? {
          verified: row.openingHoursVerified,
          summary: row.openingHoursSummary,
        }
      : null,
    isSponsored: row.isSponsored,
    reviews,
    lastUpdatedAt: row.lastUpdatedAt,
  };
}
