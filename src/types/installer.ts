export type BusinessSegment = "residential" | "commercial";

export type ServiceCategorySlug =
  | "home-ev-charger-installation"
  | "workplace-commercial-charging"
  | "solar-ev-integration"
  | "landlord-flat-charging"
  | "load-management-upgrades"
  | "fleet-depot-charging";

export type ChargerBrandSlug =
  | "ohme"
  | "hypervolt"
  | "myenergi-zappi"
  | "pod-point"
  | "easee"
  | "andersen"
  | "zaptec"
  | "rolec";

export interface VerificationStatus {
  companyClaimed: boolean;
  companyRegistrationChecked: boolean;
  certificationIndependentlyVerified: boolean;
  contactDetailsConfirmed: boolean;
  lastVerifiedAt: string | null;
}

export interface CertificationItem {
  code: "OZEV" | "NICEIC" | "NAPIT" | "ECA" | "SELECT" | "TRUSTMARK" | "BS7671";
  label: string;
  issuingBody: string;
  verificationState: "independently_verified" | "self_declared" | "pending_review";
  verifiedAt?: string;
}

export interface GenuineReview {
  id: string;
  authorName: string;
  source: string;
  rating: number;
  comment: string;
  publishedAt: string;
}

export interface InstallerRecord {
  id: string;
  slug: string;
  name: string;
  isDemoRecord: boolean;
  monogram: string;
  shortDescription: string;
  description: string;
  citySlug: string;
  cityName: string;
  region: string;
  postcodeAreas: string[];
  serviceAreas: string[];
  segments: BusinessSegment[];
  services: ServiceCategorySlug[];
  chargerBrands: ChargerBrandSlug[];
  certifications: CertificationItem[];
  verification: VerificationStatus;
  registrationNote: string;
  contact: {
    websiteUrl: string | null;
    phoneDisplay: string | null;
    emailDisplay: string | null;
  };
  openingHours: {
    verified: boolean;
    summary: string;
  } | null;
  isSponsored: boolean;
  reviews: GenuineReview[];
  lastUpdatedAt: string;
}

export interface InstallerSearchParams {
  query?: string;
  city?: string;
  service?: ServiceCategorySlug | "";
  brand?: ChargerBrandSlug | "";
  segment?: BusinessSegment | "";
  verifiedOnly?: boolean;
  sort?: "relevance" | "verified_first" | "recently_updated" | "name_asc";
  page?: number;
  pageSize?: number;
}

export interface InstallerSearchResult {
  items: InstallerRecord[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
