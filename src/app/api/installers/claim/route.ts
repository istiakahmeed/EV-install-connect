import { NextResponse } from "next/server";
import { businessClaimSchema } from "@/lib/validation/forms";
import { getPrisma } from "@/lib/db/prisma";
import { enforceRateLimit, parseJsonBody } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import { dispatchAdminAlert } from "@/lib/notifications/mailer";
import { generateReferenceId } from "@/lib/utils/ids";

export async function POST(request: Request) {
  const limited = enforceRateLimit(request, {
    bucket: "business_claim",
    limit: 3,
    windowMs: 60 * 60 * 1000,
  });
  if (limited) return limited;

  const parsedBody = await parseJsonBody(request);
  if (!parsedBody.ok) return parsedBody.response;

  try {
    const parsed = businessClaimSchema.safeParse(parsedBody.data);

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

    if (data.companyWebsiteHp?.trim()) {
      return NextResponse.json({ ok: true, referenceId: "EVC-RECEIVED" });
    }

    const turnstileFailure = await verifyTurnstileToken({
      request,
      token: data.turnstileToken,
      expectedAction: "business_claim",
    });
    if (turnstileFailure) return turnstileFailure;

    const prisma = await getPrisma();
    const targetInstaller = await prisma.installer.findUnique({
      where: { slug: data.installerSlug },
      select: { id: true, name: true },
    });

    const referenceId = generateReferenceId("EVC");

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

    await dispatchAdminAlert({
      event: "claim.created",
      referenceId: created.referenceId,
      subject: `[Profile Claim ${created.referenceId}] ${targetInstaller?.name ?? created.installerSlug}`,
      replyTo: created.businessEmail,
      summaryLines: [
        `Target listing: ${targetInstaller?.name ?? created.installerSlug}`,
        `Claimant: ${created.claimantName} (${created.roleInCompany})`,
        `Business email: ${created.businessEmail}`,
        `Verification note: ${created.verificationNote}`,
      ],
      recipientConfirmation: {
        to: created.businessEmail,
        name: created.claimantName,
        subject: `Profile ownership claim received (${created.referenceId})`,
        message:
          "We have logged your profile ownership claim. Our team checks domain email and official company/scheme registers before transferring profile ownership.",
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
