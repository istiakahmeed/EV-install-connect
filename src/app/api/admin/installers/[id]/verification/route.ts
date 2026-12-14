import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { verifyAdminAccess } from "@/lib/auth/admin";
import { getPrisma } from "@/lib/db/prisma";
import { parseJsonBody } from "@/lib/security/rate-limit";

const updateVerificationSchema = z.object({
  companyClaimed: z.boolean().optional(),
  companyRegistrationChecked: z.boolean().optional(),
  certificationIndependentlyVerified: z.boolean().optional(),
  contactDetailsConfirmed: z.boolean().optional(),
  isSponsored: z.boolean().optional(),
  isDemoRecord: z.boolean().optional(),
});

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
    const parsed = updateVerificationSchema.safeParse(parsedBody.data);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid verification update payload." },
        { status: 400 }
      );
    }

    const prisma = await getPrisma();
    const existing = await prisma.installer.findUnique({
      where: { id },
      select: {
        id: true,
        slug: true,
        citySlug: true,
        lastVerifiedAt: true,
        certificationIndependentlyVerified: true,
      },
    });

    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Installer not found." },
        { status: 404 }
      );
    }

    const today = new Date().toISOString().slice(0, 10);
    const nextCertVerified =
      parsed.data.certificationIndependentlyVerified ??
      existing.certificationIndependentlyVerified;

    const updated = await prisma.installer.update({
      where: { id },
      data: {
        ...parsed.data,
        lastUpdatedAt: today,
        lastVerifiedAt: nextCertVerified
          ? existing.lastVerifiedAt ?? today
          : null,
      },
      include: { certifications: true },
    });

    if (parsed.data.certificationIndependentlyVerified !== undefined) {
      await prisma.certification.updateMany({
        where: { installerId: id },
        data: {
          verificationState: parsed.data.certificationIndependentlyVerified
            ? "independently_verified"
            : "self_declared",
          verifiedAt: parsed.data.certificationIndependentlyVerified
            ? today
            : null,
        },
      });
    }

    revalidatePath("/");
    revalidatePath("/installers");
    revalidatePath(`/installers/${existing.slug}`);
    revalidatePath(`/ev-charger-installers/${existing.citySlug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true, installer: updated });
  } catch (error) {
    console.error("[PATCH /api/admin/installers/[id]/verification]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to update verification flags." },
      { status: 500 }
    );
  }
}
