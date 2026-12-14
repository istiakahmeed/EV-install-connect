import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyAdminAccess } from "@/lib/auth/admin";
import { getPrisma } from "@/lib/db/prisma";
import { parseJsonBody } from "@/lib/security/rate-limit";
import { adminInstallerSchema } from "@/lib/validation/forms";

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
  if (first && second) return `${first}${second}`.toUpperCase();
  return name.replace(/[^a-z0-9]/gi, "").slice(0, 2).toUpperCase() || "EV";
}

export async function POST(request: Request) {
  const denied = await verifyAdminAccess(request);
  if (denied) return denied;

  const parsedBody = await parseJsonBody(request);
  if (!parsedBody.ok) return parsedBody.response;

  try {
    const parsed = adminInstallerSchema.safeParse(parsedBody.data);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please fix the highlighted installer fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const prisma = await getPrisma();

    const city = await prisma.city.findUnique({
      where: { slug: data.citySlug.toLowerCase() },
    });
    if (!city) {
      return NextResponse.json(
        { ok: false, error: `Unknown UK city hub: ${data.citySlug}` },
        { status: 400 }
      );
    }

    const baseSlug = data.slug || toSlug(data.name) || `installer-${Date.now()}`;
    const existingSlug = await prisma.installer.findUnique({
      where: { slug: baseSlug },
      select: { id: true },
    });

    if (data.slug && existingSlug) {
      return NextResponse.json(
        { ok: false, error: `Slug "${baseSlug}" is already in use.` },
        { status: 409 }
      );
    }

    const finalSlug = existingSlug
      ? `${baseSlug}-${Date.now().toString(36).slice(-4)}`
      : baseSlug;

    const today = new Date().toISOString().slice(0, 10);
    const id = `inst-${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2, 6)}`;

    const created = await prisma.installer.create({
      data: {
        id,
        slug: finalSlug,
        name: data.name,
        isDemoRecord: data.isDemoRecord,
        monogram: toMonogram(data.name),
        shortDescription: data.shortDescription,
        description: data.description,
        citySlug: city.slug,
        cityName: city.name,
        region: city.region,
        postcodeAreasJson: JSON.stringify(
          data.postcodeAreas.map((p) => p.toUpperCase())
        ),
        serviceAreasJson: JSON.stringify(data.serviceAreas),
        segmentsJson: JSON.stringify(data.segments),
        servicesJson: JSON.stringify(data.services),
        chargerBrandsJson: JSON.stringify(data.chargerBrands),
        companyClaimed: data.companyClaimed,
        companyRegistrationChecked: data.companyRegistrationChecked,
        certificationIndependentlyVerified:
          data.certificationIndependentlyVerified,
        contactDetailsConfirmed: data.contactDetailsConfirmed,
        lastVerifiedAt: data.certificationIndependentlyVerified ? today : null,
        registrationNote:
          data.registrationNote ||
          "Created via EVInstallConnect admin operations console.",
        websiteUrl: data.websiteUrl || null,
        phoneDisplay: data.phoneDisplay || null,
        emailDisplay: data.emailDisplay || null,
        openingHoursVerified: Boolean(data.openingHoursSummary),
        openingHoursSummary: data.openingHoursSummary || null,
        isSponsored: data.isSponsored,
        lastUpdatedAt: today,
        ...(data.certifications && data.certifications.length > 0
          ? {
              certifications: {
                create: data.certifications.map((cert) => ({
                  code: cert.code,
                  label: cert.label,
                  issuingBody: cert.issuingBody,
                  verificationState: cert.verificationState,
                  verifiedAt:
                    cert.verificationState === "independently_verified"
                      ? today
                      : null,
                })),
              },
            }
          : {}),
      },
      include: { certifications: true },
    });

    revalidatePath("/");
    revalidatePath("/installers");
    revalidatePath(`/installers/${created.slug}`);
    revalidatePath("/ev-charger-installers");
    revalidatePath(`/ev-charger-installers/${city.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true, installer: created }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/admin/installers]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to create installer listing." },
      { status: 500 }
    );
  }
}
