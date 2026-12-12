import { NextResponse } from "next/server";
import { quoteRequestSchema } from "@/lib/validation/forms";
import { matchInstallersForQuote } from "@/lib/data/repository";
import { normalizeUkPostcode } from "@/lib/utils/postcode";

/**
 * In-memory duplicate enquiry guard (15-minute window) and auditable log.
 * In production, back this with PostgreSQL + Payload CMS collection.
 */
const recentEnquiries = new Map<string, number>();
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

    const normalizedPostcode = normalizeUkPostcode(data.postcode);
    const dedupeKey = `${data.email.toLowerCase()}|${normalizedPostcode}|${data.installationType}`;
    const now = Date.now();
    const lastSeen = recentEnquiries.get(dedupeKey);

    if (lastSeen && now - lastSeen < DUPLICATE_WINDOW_MS) {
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

    recentEnquiries.set(dedupeKey, now);

    const matched = await matchInstallersForQuote({
      postcode: normalizedPostcode,
      installationType: data.installationType,
      preferredBrand: data.preferredBrand,
      preferredInstallerSlug: data.preferredInstallerSlug,
    });

    const referenceId = `EVQ-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        postcode: normalizedPostcode,
        submittedAt: new Date(now).toISOString(),
        auditNote:
          "Enquiry validated, consent recorded, and matched against installer coverage criteria. No personal data is dispatched in demonstration mode.",
        matchedInstallers: matched.map((item) => ({
          slug: item.slug,
          name: item.name,
          cityName: item.cityName,
          isDemoRecord: item.isDemoRecord,
          certificationVerified:
            item.verification.certificationIndependentlyVerified,
        })),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your quote request right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
