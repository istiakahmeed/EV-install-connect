import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyAdminAccess } from "@/lib/auth/admin";
import { getPrisma } from "@/lib/db/prisma";
import { parseJsonBody } from "@/lib/security/rate-limit";
import { adminInstallerSchema } from "@/lib/validation/forms";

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
    const parsed = adminInstallerSchema.partial().safeParse(parsedBody.data);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Invalid installer update payload.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const prisma = await getPrisma();
    const existing = await prisma.installer.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Installer not found." },
        { status: 404 }
      );
    }

    const data = parsed.data;
    let citySlug = existing.citySlug;
    let cityName = existing.cityName;
    let region = existing.region;

    if (data.citySlug && data.citySlug.toLowerCase() !== existing.citySlug) {
      const city = await prisma.city.findUnique({
        where: { slug: data.citySlug.toLowerCase() },
      });
      if (!city) {
        return NextResponse.json(
          { ok: false, error: `Unknown UK city hub: ${data.citySlug}` },
          { status: 400 }
        );
      }
      citySlug = city.slug;
      cityName = city.name;
      region = city.region;
    }

    const today = new Date().toISOString().slice(0, 10);
    const nextCertVerified =
      data.certificationIndependentlyVerified ??
      existing.certificationIndependentlyVerified;

    const updated = await prisma.installer.update({
      where: { id },
      data: {
        ...(data.name !== undefined
          ? { name: data.name, monogram: toMonogram(data.name) }
          : {}),
        ...(data.shortDescription !== undefined
          ? { shortDescription: data.shortDescription }
          : {}),
        ...(data.description !== undefined
          ? { description: data.description }
          : {}),
        citySlug,
        cityName,
        region,
        ...(data.postcodeAreas !== undefined
          ? {
              postcodeAreasJson: JSON.stringify(
                data.postcodeAreas.map((p) => p.toUpperCase())
              ),
            }
          : {}),
        ...(data.serviceAreas !== undefined
          ? { serviceAreasJson: JSON.stringify(data.serviceAreas) }
          : {}),
        ...(data.segments !== undefined
          ? { segmentsJson: JSON.stringify(data.segments) }
          : {}),
        ...(data.services !== undefined
          ? { servicesJson: JSON.stringify(data.services) }
          : {}),
        ...(data.chargerBrands !== undefined
          ? { chargerBrandsJson: JSON.stringify(data.chargerBrands) }
          : {}),
        ...(data.websiteUrl !== undefined
          ? { websiteUrl: data.websiteUrl || null }
          : {}),
        ...(data.phoneDisplay !== undefined
          ? { phoneDisplay: data.phoneDisplay || null }
          : {}),
        ...(data.emailDisplay !== undefined
          ? { emailDisplay: data.emailDisplay || null }
          : {}),
        ...(data.openingHoursSummary !== undefined
          ? {
              openingHoursSummary: data.openingHoursSummary || null,
              openingHoursVerified: Boolean(data.openingHoursSummary),
            }
          : {}),
        ...(data.registrationNote !== undefined
          ? { registrationNote: data.registrationNote }
          : {}),
        ...(data.isDemoRecord !== undefined
          ? { isDemoRecord: data.isDemoRecord }
          : {}),
        ...(data.isSponsored !== undefined
          ? { isSponsored: data.isSponsored }
          : {}),
        ...(data.companyClaimed !== undefined
          ? { companyClaimed: data.companyClaimed }
          : {}),
        ...(data.companyRegistrationChecked !== undefined
          ? { companyRegistrationChecked: data.companyRegistrationChecked }
          : {}),
        ...(data.certificationIndependentlyVerified !== undefined
          ? {
              certificationIndependentlyVerified:
                data.certificationIndependentlyVerified,
            }
          : {}),
        ...(data.contactDetailsConfirmed !== undefined
          ? { contactDetailsConfirmed: data.contactDetailsConfirmed }
          : {}),
        lastVerifiedAt: nextCertVerified
          ? existing.lastVerifiedAt ?? today
          : null,
        lastUpdatedAt: today,
      },
      include: { certifications: true },
    });

    revalidatePath("/");
    revalidatePath("/installers");
    revalidatePath(`/installers/${existing.slug}`);
    revalidatePath("/ev-charger-installers");
    revalidatePath(`/ev-charger-installers/${existing.citySlug}`);
    if (citySlug !== existing.citySlug) {
      revalidatePath(`/ev-charger-installers/${citySlug}`);
    }
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true, installer: updated });
  } catch (error) {
    console.error("[PATCH /api/admin/installers/[id]]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to update installer listing." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await verifyAdminAccess(request);
  if (denied) return denied;

  try {
    const { id } = await context.params;
    const prisma = await getPrisma();
    const existing = await prisma.installer.findUnique({
      where: { id },
      select: { id: true, slug: true, citySlug: true },
    });

    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Installer not found." },
        { status: 404 }
      );
    }

    await prisma.installer.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/installers");
    revalidatePath(`/installers/${existing.slug}`);
    revalidatePath("/ev-charger-installers");
    revalidatePath(`/ev-charger-installers/${existing.citySlug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true, deletedId: id });
  } catch (error) {
    console.error("[DELETE /api/admin/installers/[id]]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to delete installer listing." },
      { status: 500 }
    );
  }
}
