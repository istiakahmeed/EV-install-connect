import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { verifyAdminAccess } from "@/lib/auth/admin";
import { getPrisma } from "@/lib/db/prisma";
import { parseJsonBody } from "@/lib/security/rate-limit";
import { generateReferenceId } from "@/lib/utils/ids";

const bulkRegistrationsSchema = z.object({
  ids: z.array(z.string().min(1)).min(1).max(100),
  action: z.enum(["approve", "reject", "pending", "delete"]),
  reviewNotes: z.string().trim().max(500).optional(),
});

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

function toMonogram(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((w) => /[a-z0-9]/i.test(w));
  const first = words[0]?.[0];
  const second = words[1]?.[0];
  if (first && second) {
    return `${first}${second}`.toUpperCase();
  }
  return name.replace(/[^a-z0-9]/gi, "").slice(0, 2).toUpperCase() || "EV";
}

function extractDetectedBrands(reviewNotes: string | null): string[] {
  if (!reviewNotes) return [];
  const match = reviewNotes.match(/Detected brands:\s*([^|]+)/i);
  if (!match?.[1]) return [];
  return match[1]
    .split(",")
    .map((b) => b.trim())
    .filter(Boolean)
    .slice(0, 12);
}

export async function POST(request: Request) {
  const denied = await verifyAdminAccess(request);
  if (denied) return denied;

  const parsedBody = await parseJsonBody(request);
  if (!parsedBody.ok) return parsedBody.response;

  try {
    const parsed = bulkRegistrationsSchema.safeParse(parsedBody.data);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid bulk registration payload." },
        { status: 400 }
      );
    }

    const { ids, action, reviewNotes } = parsed.data;
    const prisma = await getPrisma();

    if (action === "delete") {
      const deleted = await prisma.businessRegistration.deleteMany({
        where: { id: { in: ids } },
      });
      return NextResponse.json({
        ok: true,
        action,
        affected: deleted.count,
      });
    }

    if (action === "reject" || action === "pending") {
      const status = action === "reject" ? "rejected" : "pending";
      const updated = await prisma.businessRegistration.updateMany({
        where: { id: { in: ids } },
        data: {
          status,
          ...(reviewNotes !== undefined ? { reviewNotes } : {}),
        },
      });
      return NextResponse.json({
        ok: true,
        action,
        affected: updated.count,
      });
    }

    // Bulk approve & publish to live directory
    const [registrations, cities, existingInstallers] = await Promise.all([
      prisma.businessRegistration.findMany({
        where: { id: { in: ids } },
      }),
      prisma.city.findMany(),
      prisma.installer.findMany({ select: { slug: true } }),
    ]);

    const usedSlugs = new Set(existingInstallers.map((i) => i.slug));
    const revalidatedCities = new Set<string>();
    const createdSlugs: string[] = [];
    const today = new Date().toISOString().slice(0, 10);

    for (const existing of registrations) {
      let approvedInstallerSlug = existing.approvedInstallerSlug;

      if (!approvedInstallerSlug) {
        const submittedPostcodes = existing.postcodeAreas
          .split(/[,;\s]+/)
          .map((p) => p.trim().toUpperCase())
          .filter(Boolean);

        const matchedByCity = cities.find(
          (c) =>
            c.name.toLowerCase() === existing.city.trim().toLowerCase() ||
            c.slug === existing.city.trim().toLowerCase()
        );

        const matchedByPostcode =
          !matchedByCity && submittedPostcodes.length > 0
            ? cities.find((c) => {
                try {
                  const areas = JSON.parse(c.postcodeAreasJson) as string[];
                  return areas.some((a) =>
                    submittedPostcodes.includes(a.toUpperCase())
                  );
                } catch {
                  return false;
                }
              })
            : undefined;

        const hubCity = matchedByCity ?? matchedByPostcode ?? cities[0];

        if (hubCity) {
          revalidatedCities.add(hubCity.slug);
          const baseSlug =
            toSlug(existing.companyName) || `installer-${Date.now()}`;
          let finalSlug = baseSlug;
          while (usedSlugs.has(finalSlug)) {
            finalSlug = `${baseSlug}-${generateReferenceId("X").slice(-6).toLowerCase()}`;
          }
          usedSlugs.add(finalSlug);

          const segments =
            existing.segments === "both"
              ? ["residential", "commercial"]
              : [existing.segments];

          const services =
            existing.segments === "commercial"
              ? ["workplace-commercial-charging", "load-management-upgrades"]
              : [
                  "home-ev-charger-installation",
                  ...(existing.segments === "both"
                    ? ["workplace-commercial-charging"]
                    : []),
                ];

          const certsToCreate: Array<{
            code: string;
            label: string;
            issuingBody: string;
            verificationState: string;
            verifiedAt: string | null;
          }> = [];

          if (
            existing.schemeMembership !== "NONE" &&
            existing.schemeMembership !== "OTHER"
          ) {
            certsToCreate.push({
              code: existing.schemeMembership,
              label: `${existing.schemeMembership} Registered Installer`,
              issuingBody: existing.schemeMembership,
              verificationState: "self_declared",
              verifiedAt: null,
            });
          }

          if (existing.ozevAuthorised === "yes") {
            certsToCreate.push({
              code: "OZEV",
              label: "OZEV Authorised Installer",
              issuingBody: "Office for Zero Emission Vehicles",
              verificationState: "self_declared",
              verifiedAt: null,
            });
          }

          const displayCityName = matchedByCity
            ? matchedByCity.name
            : existing.city.trim();
          const displayRegion = matchedByCity
            ? matchedByCity.region
            : matchedByPostcode
              ? matchedByPostcode.region
              : "United Kingdom";

          const isPublicImport = /^Public (Business|Register) Listing$/i.test(
            existing.contactName.trim()
          );
          const detectedBrands = extractDetectedBrands(existing.reviewNotes);

          await prisma.installer.create({
            data: {
              id: generateReferenceId("inst").toLowerCase(),
              slug: finalSlug,
              name: existing.companyName,
              isDemoRecord: false,
              monogram: toMonogram(existing.companyName),
              shortDescription: `UK EV charger installation contractor based in ${displayCityName}, covering ${submittedPostcodes.join(", ") || displayCityName}.`,
              description: isPublicImport
                ? `${existing.companyName} is listed from verified UK electrical trade registers covering ${displayCityName}. Business owners can claim this profile to confirm additional charger brands and opening hours.`
                : `${existing.companyName} applied through EVInstallConnect and was approved for directory publication. Electrical scheme memberships and supported charger brands are confirmed via the verification workflow.`,
              citySlug: hubCity.slug,
              cityName: displayCityName,
              region: displayRegion,
              postcodeAreasJson: JSON.stringify(
                submittedPostcodes.length > 0
                  ? submittedPostcodes
                  : [displayCityName.slice(0, 2).toUpperCase()]
              ),
              serviceAreasJson: JSON.stringify(
                displayCityName === displayRegion
                  ? [displayCityName]
                  : [displayCityName, displayRegion]
              ),
              segmentsJson: JSON.stringify(segments),
              servicesJson: JSON.stringify(services),
              chargerBrandsJson: JSON.stringify(detectedBrands),
              companyClaimed: !isPublicImport,
              companyRegistrationChecked: false,
              certificationIndependentlyVerified: false,
              contactDetailsConfirmed: Boolean(
                existing.phone?.trim() ||
                  (existing.email?.includes("@") &&
                    !existing.email.endsWith(".local"))
              ),
              lastVerifiedAt: null,
              registrationNote: existing.schemeRegistrationNumber
                ? `Submitted scheme reference: ${existing.schemeRegistrationNumber}`
                : "Approved via contractor onboarding queue; independent scheme check pending.",
              websiteUrl: existing.websiteUrl,
              phoneDisplay: existing.phone?.trim() || null,
              emailDisplay:
                existing.email?.includes("@") &&
                !existing.email.endsWith(".local")
                  ? existing.email.trim()
                  : null,
              openingHoursVerified: false,
              openingHoursSummary: null,
              isSponsored: false,
              lastUpdatedAt: today,
              certifications: {
                create: certsToCreate,
              },
            },
          });

          approvedInstallerSlug = finalSlug;
          createdSlugs.push(finalSlug);
        }
      }

      await prisma.businessRegistration.update({
        where: { id: existing.id },
        data: {
          status: "approved",
          reviewNotes: reviewNotes ?? existing.reviewNotes,
          approvedInstallerSlug,
        },
      });
    }

    revalidatePath("/");
    revalidatePath("/installers");
    revalidatePath("/ev-charger-installers");
    revalidatePath("/sitemap.xml");
    for (const slug of createdSlugs) {
      revalidatePath(`/installers/${slug}`);
    }
    for (const citySlug of revalidatedCities) {
      revalidatePath(`/ev-charger-installers/${citySlug}`);
    }

    return NextResponse.json({
      ok: true,
      action,
      affected: registrations.length,
      publishedCount: createdSlugs.length,
      createdSlugs,
    });
  } catch (error) {
    console.error("[POST /api/admin/registrations/bulk]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to process bulk registration action." },
      { status: 500 }
    );
  }
}
