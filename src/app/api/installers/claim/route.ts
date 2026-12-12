import { NextResponse } from "next/server";
import { businessClaimSchema } from "@/lib/validation/forms";
import { getPrisma } from "@/lib/db/prisma";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = businessClaimSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please complete all required claim verification fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (data.companyWebsiteHp) {
      return NextResponse.json({ ok: true, referenceId: "EVC-RECEIVED" });
    }

    const prisma = getPrisma();
    const targetInstaller = await prisma.installer.findUnique({
      where: { slug: data.installerSlug },
      select: { id: true },
    });

    const referenceId = `EVC-${Date.now().toString(36).toUpperCase()}`;

    const created = await prisma.businessClaim.create({
      data: {
        referenceId,
        installerId: targetInstaller?.id ?? null,
        installerSlug: data.installerSlug,
        claimantName: data.claimantName,
        roleInCompany: data.roleInCompany,
        businessEmail: data.businessEmail.toLowerCase(),
        verificationNote: data.verificationNote,
        status: "pending",
      },
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId: created.referenceId,
        message:
          "Your profile claim request has been recorded in the verification queue. Our team checks business ownership before granting profile access.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/installers/claim]", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your claim request right now.",
      },
      { status: 500 }
    );
  }
}
