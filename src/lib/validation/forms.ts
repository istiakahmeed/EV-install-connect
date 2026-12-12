import { z } from "zod";
import { isValidUkPostcode } from "@/lib/utils/postcode";

export const quoteRequestSchema = z.object({
  // Step 1: Installation details
  postcode: z
    .string()
    .trim()
    .min(5, "Enter a valid UK postcode (e.g. SW1A 1AA)")
    .refine(isValidUkPostcode, "Enter a valid UK postcode (e.g. M1 1AE)"),
  propertyType: z.enum([
    "detached-house",
    "semi-detached-house",
    "terraced-house",
    "flat-apartment",
    "commercial-premises",
    "rental-portfolio",
  ]),
  installationType: z.enum([
    "home-ev-charger",
    "solar-ev-integration",
    "landlord-flat",
    "workplace-commercial",
    "fleet-depot",
  ]),
  preferredBrand: z.string().min(1, "Select a charger preference"),
  alreadyOwnsCharger: z.enum(["no", "yes"]),
  parkingSituation: z.enum([
    "private-driveway",
    "private-garage",
    "allocated-bay",
    "commercial-car-park",
    "on-street-only",
  ]),
  timeframe: z.enum([
    "asap",
    "within-1-month",
    "1-to-3-months",
    "planning-ahead",
  ]),
  projectNotes: z
    .string()
    .trim()
    .max(1200, "Keep project notes under 1,200 characters")
    .optional(),

  // Step 2: Contact & consent
  fullName: z.string().trim().min(2, "Enter your full name").max(120),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(10, "Enter a valid UK telephone number")
    .max(20, "Telephone number is too long")
    .regex(/^[0-9+\s()-]+$/, "Enter a valid telephone number"),
  preferredInstallerSlug: z.string().optional(),
  privacyConsent: z.literal(true, {
    errorMap: () => ({
      message:
        "You must acknowledge how your enquiry details are shared with matched installers.",
    }),
  }),
  marketingOptIn: z.boolean().optional(),
  // Honeypot anti-spam field
  companyWebsiteHp: z.string().max(0).optional(),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;

export const businessRegistrationSchema = z.object({
  companyName: z.string().trim().min(2, "Enter your company name").max(140),
  contactName: z.string().trim().min(2, "Enter your name").max(120),
  email: z.string().trim().email("Enter a valid work email address"),
  phone: z.string().trim().min(10, "Enter a UK business telephone number").max(20),
  city: z.string().trim().min(2, "Enter your primary UK city or town"),
  postcodeAreas: z
    .string()
    .trim()
    .min(1, "List the UK postcode areas you cover (e.g. M, SK, WA)"),
  schemeMembership: z.enum([
    "NICEIC",
    "NAPIT",
    "ECA",
    "SELECT",
    "OTHER",
    "NONE",
  ]),
  schemeRegistrationNumber: z
    .string()
    .trim()
    .max(60)
    .optional(),
  ozevAuthorised: z.enum(["yes", "no"]),
  segments: z.enum(["residential", "commercial", "both"]),
  websiteUrl: z
    .string()
    .trim()
    .url("Enter a valid URL starting with https://")
    .or(z.literal(""))
    .optional(),
  consentAccuracy: z.literal(true, {
    errorMap: () => ({
      message: "Confirm that the submitted business details are accurate.",
    }),
  }),
  companyWebsiteHp: z.string().max(0).optional(),
});

export type BusinessRegistrationInput = z.infer<
  typeof businessRegistrationSchema
>;

export const businessClaimSchema = z.object({
  installerSlug: z.string().trim().min(2, "Select or enter the listing slug"),
  claimantName: z.string().trim().min(2, "Enter your full name").max(120),
  roleInCompany: z.string().trim().min(2, "Enter your role (e.g. Director)").max(80),
  businessEmail: z.string().trim().email("Enter a valid business email"),
  verificationNote: z
    .string()
    .trim()
    .min(10, "Provide your Companies House or scheme registration reference to verify ownership")
    .max(600),
  companyWebsiteHp: z.string().max(0).optional(),
});

export type BusinessClaimInput = z.infer<typeof businessClaimSchema>;
