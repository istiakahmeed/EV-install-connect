import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { verifyAdminAccess } from "@/lib/auth/admin";
import { getPrisma } from "@/lib/db/prisma";
import { parseJsonBody } from "@/lib/security/rate-limit";
import { generateReferenceId } from "@/lib/utils/ids";

const reviewRegistrationSchema = z.object({
  status: z.enum(["approved", "rejected", "pending"]),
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

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await verifyAdminAccess(request);
  if (denied) return denied;

  const parsedBody = await parseJsonBody(request);
  if (!parsedBody.ok) return parsedBody.response;

  try {
    const { id } = await context.params;
    const parsed = reviewRegistrationSchema.safeParse(parsedBody.data);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid registration review payload." },
        { status: 400 }
      );
    }

    const prisma = await getPrisma();
    const existing = await prisma.businessRegistration.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Registration record not found." },
        { status: 404 }
      );
    }

    let approvedInstallerSlug = existing.approvedInstallerSlug;
    let revalidatedCitySlug: string | null = null;

    if (parsed.data.status === "approved" && !approvedInstallerSlug) {
      const cities = await prisma.city.findMany();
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
        revalidatedCitySlug = hubCity.slug;
        const baseSlug = toSlug(existing.companyName) || `installer-${Date.now()}`;
        const existingSlug = await prisma.installer.findUnique({
          where: { slug: baseSlug },
          select: { id: true },
        });
        const finalSlug = existingSlug
          ? `${baseSlug}-${generateReferenceId("X").slice(-6).toLowerCase()}`
          : baseSlug;

        const postcodeAreas = submittedPostcodes;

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

        const today = new Date().toISOString().slice(0, 10);
        const installerId = generateReferenceId("inst").toLowerCase();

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

        await prisma.installer.create({
          data: {
            id: installerId,
            slug: finalSlug,
            name: existing.companyName,
            isDemoRecord: false,
            monogram: toMonogram(existing.companyName),
            shortDescription: `UK EV charger installation contractor based in ${displayCityName}, covering ${postcodeAreas.join(", ") || displayCityName}.`,
            description: `${existing.companyName} applied through EVInstallConnect and was approved for directory publication. Electrical scheme memberships and supported charger brands are confirmed via the verification workflow.`,
            citySlug: hubCity.slug,
            cityName: displayCityName,
            region: displayRegion,
            postcodeAreasJson: JSON.stringify(
              postcodeAreas.length > 0
                ? postcodeAreas
                : [displayCityName.slice(0, 2).toUpperCase()]
            ),
            serviceAreasJson: JSON.stringify(
              displayCityName === displayRegion
                ? [displayCityName]
                : [displayCityName, displayRegion]
            ),
            segmentsJson: JSON.stringify(segments),
            servicesJson: JSON.stringify(services),
            chargerBrandsJson: JSON.stringify([]),
            companyClaimed: !/^Public (Business|Register) Listing$/i.test(
              existing.contactName.trim()
            ),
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
      }
    }

    const updated = await prisma.businessRegistration.update({
      where: { id },
      data: {
        status: parsed.data.status,
        reviewNotes: parsed.data.reviewNotes ?? existing.reviewNotes,
        approvedInstallerSlug,
      },
    });

    revalidatePath("/");
    revalidatePath("/installers");
    revalidatePath("/ev-charger-installers");
    revalidatePath("/sitemap.xml");
    if (approvedInstallerSlug) {
      revalidatePath(`/installers/${approvedInstallerSlug}`);
    }
    if (revalidatedCitySlug) {
      revalidatePath(`/ev-charger-installers/${revalidatedCitySlug}`);
    }

    return NextResponse.json({
      ok: true,
      registration: updated,
      approvedInstallerSlug,
    });
  } catch (error) {
    console.error("[PATCH /api/admin/registrations/[id]]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to update registration status." },
      { status: 500 }
    );
  }
}
