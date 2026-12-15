import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { verifyAdminAccess } from "@/lib/auth/admin";
import { getPrisma } from "@/lib/db/prisma";
import { parseJsonBody } from "@/lib/security/rate-limit";

const bulkInstallersSchema = z.object({
  ids: z.array(z.string().min(1)).min(1).max(100),
  action: z.enum([
    "verify_scheme",
    "unverify_scheme",
    "confirm_contact",
    "unconfirm_contact",
    "check_registration",
    "uncheck_registration",
    "set_claimed",
    "unset_claimed",
    "set_sponsored",
    "unset_sponsored",
    "delete",
  ]),
});

export async function POST(request: Request) {
  const denied = await verifyAdminAccess(request);
  if (denied) return denied;

  const parsedBody = await parseJsonBody(request);
  if (!parsedBody.ok) return parsedBody.response;

  try {
    const parsed = bulkInstallersSchema.safeParse(parsedBody.data);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid bulk installer payload." },
        { status: 400 }
      );
    }

    const { ids, action } = parsed.data;
    const prisma = await getPrisma();

    const targets = await prisma.installer.findMany({
      where: { id: { in: ids } },
      select: { id: true, slug: true, citySlug: true },
    });

    if (targets.length === 0) {
      return NextResponse.json(
        { ok: false, error: "No matching installers found." },
        { status: 404 }
      );
    }

    const targetIds = targets.map((t) => t.id);
    const today = new Date().toISOString().slice(0, 10);

    if (action === "delete") {
      await prisma.installer.deleteMany({
        where: { id: { in: targetIds } },
      });
    } else if (action === "verify_scheme" || action === "unverify_scheme") {
      const verified = action === "verify_scheme";
      await Promise.all([
        prisma.certification.updateMany({
          where: { installerId: { in: targetIds } },
          data: {
            verificationState: verified
              ? "independently_verified"
              : "self_declared",
            verifiedAt: verified ? today : null,
          },
        }),
        prisma.installer.updateMany({
          where: { id: { in: targetIds } },
          data: {
            certificationIndependentlyVerified: verified,
            lastVerifiedAt: verified ? today : null,
            lastUpdatedAt: today,
          },
        }),
      ]);
    } else {
      const updateMap = {
        confirm_contact: { contactDetailsConfirmed: true },
        unconfirm_contact: { contactDetailsConfirmed: false },
        check_registration: { companyRegistrationChecked: true },
        uncheck_registration: { companyRegistrationChecked: false },
        set_claimed: { companyClaimed: true },
        unset_claimed: { companyClaimed: false },
        set_sponsored: { isSponsored: true },
        unset_sponsored: { isSponsored: false },
      } as const;

      await prisma.installer.updateMany({
        where: { id: { in: targetIds } },
        data: {
          ...updateMap[action],
          lastUpdatedAt: today,
        },
      });
    }

    const touchedCities = new Set(targets.map((t) => t.citySlug));
    revalidatePath("/");
    revalidatePath("/installers");
    revalidatePath("/ev-charger-installers");
    revalidatePath("/sitemap.xml");
    for (const t of targets) {
      revalidatePath(`/installers/${t.slug}`);
    }
    for (const citySlug of touchedCities) {
      revalidatePath(`/ev-charger-installers/${citySlug}`);
    }

    return NextResponse.json({
      ok: true,
      action,
      affected: targetIds.length,
    });
  } catch (error) {
    console.error("[POST /api/admin/installers/bulk]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to process bulk installer action." },
      { status: 500 }
    );
  }
}
