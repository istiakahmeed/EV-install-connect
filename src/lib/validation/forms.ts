import { z } from "zod";
import { isValidUkPostcode } from "@/lib/utils/postcode";

const safeHttpUrlSchema = z
  .string()
  .trim()
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "Enter a valid URL starting with https:// or http://" }
  );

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
  turnstileToken: z.string().max(2048).optional(),
  // Honeypot anti-spam field (allow non-empty here so API handlers can silently reject bots)
  companyWebsiteHp: z.string().max(200).optional(),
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
  websiteUrl: safeHttpUrlSchema.optional(),
  consentAccuracy: z.literal(true, {
    errorMap: () => ({
      message: "Confirm that the submitted business details are accurate.",
    }),
  }),
  turnstileToken: z.string().max(2048).optional(),
  companyWebsiteHp: z.string().max(200).optional(),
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
    .min(
      10,
      "Provide your Companies House or scheme registration reference to verify ownership"
    )
    .max(600),
  turnstileToken: z.string().max(2048).optional(),
  companyWebsiteHp: z.string().max(200).optional(),
});

export type BusinessClaimInput = z.infer<typeof businessClaimSchema>;

export const contactEnquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(120),
  email: z.string().trim().email("Enter a valid email address"),
  topic: z.enum([
    "general",
    "installer-support",
    "editorial-correction",
    "privacy-gdpr",
    "partnership",
  ]),
  message: z
    .string()
    .trim()
    .min(15, "Please provide at least 15 characters describing your enquiry")
    .max(2000, "Keep your message under 2,000 characters"),
  turnstileToken: z.string().max(2048).optional(),
  companyWebsiteHp: z.string().max(200).optional(),
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;

export const adminInstallerSchema = z.object({
  name: z.string().trim().min(2, "Company name is required").max(140),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens")
    .min(2)
    .max(80)
    .optional(),
  citySlug: z.string().trim().min(2, "Select a UK city hub"),
  shortDescription: z.string().trim().min(10, "Short description is required").max(320),
  description: z.string().trim().min(20, "Full description is required").max(2500),
  postcodeAreas: z.array(z.string().trim().min(1).max(8)).min(1, "Add at least one postcode area"),
  serviceAreas: z.array(z.string().trim().min(1).max(80)).min(1, "Add at least one service area"),
  segments: z.array(z.enum(["residential", "commercial"])).min(1),
  services: z.array(z.string().trim().min(1)).min(1),
  chargerBrands: z.array(z.string().trim().min(1)).default([]),
  websiteUrl: safeHttpUrlSchema.nullable().optional(),
  phoneDisplay: z.string().trim().max(40).nullable().optional(),
  emailDisplay: z.string().trim().email("Enter a valid business email").or(z.literal("")).nullable().optional(),
  openingHoursSummary: z.string().trim().max(120).nullable().optional(),
  registrationNote: z.string().trim().max(500).default(""),
  isDemoRecord: z.boolean().default(false),
  isSponsored: z.boolean().default(false),
  companyClaimed: z.boolean().default(false),
  companyRegistrationChecked: z.boolean().default(false),
  certificationIndependentlyVerified: z.boolean().default(false),
  contactDetailsConfirmed: z.boolean().default(false),
  certifications: z
    .array(
      z.object({
        code: z.string().trim().min(1).max(32),
        label: z.string().trim().min(2).max(120),
        issuingBody: z.string().trim().min(2).max(120),
        verificationState: z.enum([
          "independently_verified",
          "self_declared",
          "pending_review",
        ]),
      })
    )
    .optional(),
});

export type AdminInstallerInput = z.infer<typeof adminInstallerSchema>;
