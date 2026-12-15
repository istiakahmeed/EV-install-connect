export interface AdminQuoteMatch {
  id: string;
  matchScore: number;
  installer: {
    id: string;
    slug: string;
    name: string;
    cityName: string;
  };
}

export interface AdminQuote {
  id: string;
  referenceId: string;
  postcode: string;
  propertyType: string;
  installationType: string;
  preferredBrand: string;
  parkingSituation: string;
  timeframe: string;
  projectNotes: string | null;
  fullName: string;
  email: string;
  phone: string;
  status: string;
  createdAt: string;
  matches: AdminQuoteMatch[];
}

export interface AdminRegistration {
  id: string;
  referenceId: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  city: string;
  postcodeAreas: string;
  schemeMembership: string;
  schemeRegistrationNumber: string | null;
  ozevAuthorised: string;
  segments: string;
  websiteUrl: string | null;
  status: string;
  reviewNotes: string | null;
  approvedInstallerSlug: string | null;
  createdAt: string;
}

export interface AdminClaim {
  id: string;
  referenceId: string;
  installerSlug: string;
  claimantName: string;
  roleInCompany: string;
  businessEmail: string;
  verificationNote: string;
  status: string;
  reviewNotes: string | null;
  createdAt: string;
  installer: {
    id: string;
    slug: string;
    name: string;
    cityName: string;
    companyClaimed: boolean;
  } | null;
}

export interface AdminContactMessage {
  id: string;
  referenceId: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  status: string;
  createdAt: string;
}

export interface AdminInstaller {
  id: string;
  slug: string;
  name: string;
  citySlug: string;
  cityName: string;
  region: string;
  shortDescription: string;
  description: string;
  postcodeAreasJson: string;
  serviceAreasJson: string;
  segmentsJson: string;
  servicesJson: string;
  chargerBrandsJson: string;
  websiteUrl: string | null;
  phoneDisplay: string | null;
  emailDisplay: string | null;
  openingHoursSummary: string | null;
  registrationNote: string;
  isDemoRecord: boolean;
  companyClaimed: boolean;
  companyRegistrationChecked: boolean;
  certificationIndependentlyVerified: boolean;
  contactDetailsConfirmed: boolean;
  isSponsored: boolean;
  lastVerifiedAt: string | null;
  lastUpdatedAt: string;
  certifications: Array<{
    id: string;
    code: string;
    verificationState: string;
  }>;
  _count: {
    quoteMatches: number;
    claims: number;
  };
}

export interface OverviewPayload {
  ok: boolean;
  databaseMode:
    | "local-sqlite"
    | "cloudflare-d1-http"
    | "cloudflare-d1-binding";
  counts: {
    installers: number;
    liveInstallers: number;
    demoInstallers: number;
    verifiedInstallers: number;
    cities: number;
    quotes: number;
    pendingRegistrations: number;
    pendingClaims: number;
    newContactMessages: number;
  };
  cities: Array<{ slug: string; name: string; region: string }>;
  quotes: AdminQuote[];
  registrations: AdminRegistration[];
  claims: AdminClaim[];
  contactMessages: AdminContactMessage[];
  installers: AdminInstaller[];
}

export type AdminSection =
  | "overview"
  | "analytics"
  | "registrations"
  | "verification"
  | "quotes"
  | "claims"
  | "contacts";
