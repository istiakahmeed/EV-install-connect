import { NextResponse } from "next/server";
import { contactEnquirySchema } from "@/lib/validation/forms";
import { getPrisma } from "@/lib/db/prisma";
import { enforceRateLimit, parseJsonBody } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import { dispatchAdminAlert } from "@/lib/notifications/mailer";
import { generateReferenceId } from "@/lib/utils/ids";

const TOPIC_LABELS: Record<string, string> = {
  general: "General directory enquiry",
  "installer-support": "Installer listing support",
  "editorial-correction": "Editorial or grant accuracy update",
  "privacy-gdpr": "UK GDPR / privacy request",
  partnership: "Commercial or partnership enquiry",
};

export async function POST(request: Request) {
  const limited = enforceRateLimit(request, {
    bucket: "contact",
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });
  if (limited) return limited;

  const parsedBody = await parseJsonBody(request);
  if (!parsedBody.ok) return parsedBody.response;

  try {
    const parsed = contactEnquirySchema.safeParse(parsedBody.data);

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

    if (data.companyWebsiteHp?.trim()) {
      return NextResponse.json({
        ok: true,
        referenceId: "EVM-RECEIVED",
      });
    }

    const turnstileFailure = await verifyTurnstileToken({
      request,
      token: data.turnstileToken,
      expectedAction: "contact_enquiry",
    });
    if (turnstileFailure) return turnstileFailure;

    const prisma = await getPrisma();
    const referenceId = generateReferenceId("EVM");

    const created = await prisma.contactMessage.create({
      data: {
        referenceId,
        name: data.name,
        email: data.email.toLowerCase(),
        topic: data.topic,
        message: data.message,
        status: "new",
      },
    });

    await dispatchAdminAlert({
      event: "contact.created",
      referenceId: created.referenceId,
      subject: `[Contact ${created.referenceId}] ${TOPIC_LABELS[data.topic] ?? data.topic}`,
      replyTo: created.email,
      summaryLines: [
        `Reference: ${created.referenceId}`,
        `From: ${created.name} <${created.email}>`,
        `Topic: ${TOPIC_LABELS[data.topic] ?? data.topic}`,
        `Message: ${created.message}`,
      ],
      recipientConfirmation: {
        to: created.email,
        name: created.name,
        subject: `We received your message (${created.referenceId})`,
        message:
          "Thank you for contacting EVInstallConnect. Our UK team has logged your enquiry and will respond within two working days.",
      },
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId: created.referenceId,
        message:
          "Your message has been logged. Our UK team will reply to your email address shortly.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/contact]", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to send your message right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
