import { NextResponse } from "next/server";
import { quoteRequestSchema } from "@/lib/validation/forms";
import { scoreInstallersForQuote } from "@/lib/data/repository";
import { getPrisma } from "@/lib/db/prisma";
import {
  extractPostcodeArea,
  normalizeUkPostcode,
} from "@/lib/utils/postcode";

const DUPLICATE_WINDOW_MS = 15 * 60 * 1000;

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = quoteRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted form fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Silent honeypot rejection
    if (data.companyWebsiteHp) {
      return NextResponse.json({
        ok: true,
        referenceId: "EVQ-RECEIVED",
        matchedInstallers: [],
      });
    }

    const prisma = getPrisma();
    const normalizedPostcode = normalizeUkPostcode(data.postcode);
    const postcodeArea = extractPostcodeArea(normalizedPostcode);
    const dedupeKey = `${data.email.toLowerCase()}|${normalizedPostcode}|${data.installationType}`;
    const windowStart = new Date(Date.now() - DUPLICATE_WINDOW_MS);

    const existingRecent = await prisma.quoteRequest.findFirst({
      where: {
        dedupeKey,
        createdAt: { gte: windowStart },
      },
      select: { id: true, referenceId: true },
    });

    if (existingRecent) {
      return NextResponse.json(
        {
          ok: false,
          code: "DUPLICATE_ENQUIRY",
          error:
            "A quote request with these details was already submitted recently. Please wait before sending a duplicate enquiry.",
        },
        { status: 409 }
      );
    }

    const scoredMatches = await scoreInstallersForQuote({
      postcode: normalizedPostcode,
      installationType: data.installationType,
      preferredBrand: data.preferredBrand,
      preferredInstallerSlug: data.preferredInstallerSlug,
    });

    const referenceId = `EVQ-${Date.now().toString(36).toUpperCase()}`;

    const created = await prisma.quoteRequest.create({
      data: {
        referenceId,
        postcode: normalizedPostcode,
        postcodeArea,
        propertyType: data.propertyType,
        installationType: data.installationType,
        preferredBrand: data.preferredBrand,
        alreadyOwnsCharger: data.alreadyOwnsCharger,
        parkingSituation: data.parkingSituation,
        timeframe: data.timeframe,
        projectNotes: data.projectNotes ?? null,
        fullName: data.fullName,
        email: data.email.toLowerCase(),
        phone: data.phone,
        preferredInstallerSlug: data.preferredInstallerSlug ?? null,
        privacyConsent: data.privacyConsent,
        marketingOptIn: data.marketingOptIn ?? false,
        dedupeKey,
        status: scoredMatches.length > 0 ? "matched" : "new",
        matches: {
          create: scoredMatches.map((entry) => ({
            installerId: entry.installer.id,
            matchScore: entry.score,
          })),
        },
      },
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId: created.referenceId,
        postcode: created.postcode,
        submittedAt: created.createdAt.toISOString(),
        auditNote:
          "Enquiry validated, persisted to SQLite/D1 via Prisma, consent recorded, and matched against installer coverage criteria.",
        matchedInstallers: scoredMatches.map(({ installer, score }) => ({
          slug: installer.slug,
          name: installer.name,
          cityName: installer.cityName,
          isDemoRecord: installer.isDemoRecord,
          certificationVerified:
            installer.verification.certificationIndependentlyVerified,
          matchScore: score,
        })),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/quotes]", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your quote request right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
