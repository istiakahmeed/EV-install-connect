export interface CityFaq {
  question: string;
  answer: string;
}

export interface CityLocation {
  slug: string;
  name: string;
  region: string;
  country: "England" | "Scotland" | "Wales" | "Northern Ireland";
  postcodeAreas: string[];
  dnoName: string;
  dnoNote: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  localConsiderations: string[];
  customerGuidance: string[];
  nearbyCitySlugs: string[];
  faqs: CityFaq[];
  minInstallersForIndex: number;
  lastReviewedAt: string;
}
