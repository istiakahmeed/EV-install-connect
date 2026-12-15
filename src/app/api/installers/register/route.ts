import { NextResponse } from "next/server";
import { businessRegistrationSchema } from "@/lib/validation/forms";
import { getPrisma } from "@/lib/db/prisma";
import { enforceRateLimit, parseJsonBody } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import { dispatchAdminAlert } from "@/lib/notifications/mailer";
import { generateReferenceId } from "@/lib/utils/ids";

export async function POST(request: Request) {
  const limited = enforceRateLimit(request, {
    bucket: "business_register",
    limit: 3,
    windowMs: 60 * 60 * 1000,
  });
  if (limited) return limited;

  const parsedBody = await parseJsonBody(request);
  if (!parsedBody.ok) return parsedBody.response;

  try {
    const parsed = businessRegistrationSchema.safeParse(parsedBody.data);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please correct the highlighted fields before submitting.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (data.companyWebsiteHp?.trim()) {
      return NextResponse.json({ ok: true, referenceId: "EVB-RECEIVED" });
    }

    const turnstileFailure = await verifyTurnstileToken({
      request,
      token: data.turnstileToken,
      expectedAction: "business_register",
    });
    if (turnstileFailure) return turnstileFailure;

    const prisma = await getPrisma();
    const referenceId = generateReferenceId("EVB");

    const created = await prisma.businessRegistration.create({
      data: {
        referenceId,
        companyName: data.companyName,
        contactName: data.contactName,
        email: data.email.toLowerCase(),
        phone: data.phone,
        city: data.city,
        postcodeAreas: data.postcodeAreas,
        schemeMembership: data.schemeMembership,
        schemeRegistrationNumber: data.schemeRegistrationNumber || null,
        ozevAuthorised: data.ozevAuthorised,
        segments: data.segments,
        websiteUrl: data.websiteUrl || null,
        status: "pending",
      },
    });

    await dispatchAdminAlert({
      event: "registration.created",
      referenceId: created.referenceId,
      subject: `[Contractor Application ${created.referenceId}] ${created.companyName}`,
      replyTo: created.email,
      summaryLines: [
        `Company: ${created.companyName}`,
        `Contact: ${created.contactName} (${created.email}, ${created.phone})`,
        `Location: ${created.city} (${created.postcodeAreas})`,
        `Scheme: ${created.schemeMembership} ${created.schemeRegistrationNumber ?? ""} | OZEV: ${created.ozevAuthorised}`,
        `Segments: ${created.segments}`,
      ],
      recipientConfirmation: {
        to: created.email,
        name: created.contactName,
        subject: `EVInstallConnect listing application received (${created.referenceId})`,
        message: `We have received the directory listing application for ${created.companyName}. Our verification team will review your company registration and scheme credentials before publishing.`,
      },
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId: created.referenceId,
        companyName: created.companyName,
        message:
          "Your business listing application has been saved for verification review.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/installers/register]", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to submit your application right now.",
      },
      { status: 500 }
    );
  }
}
