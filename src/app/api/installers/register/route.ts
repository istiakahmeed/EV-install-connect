import { NextResponse } from "next/server";
import { businessRegistrationSchema } from "@/lib/validation/forms";
import { getPrisma } from "@/lib/db/prisma";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = businessRegistrationSchema.safeParse(body);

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

    if (data.companyWebsiteHp) {
      return NextResponse.json({ ok: true, referenceId: "EVB-RECEIVED" });
    }

    const prisma = getPrisma();
    const referenceId = `EVB-${Date.now().toString(36).toUpperCase()}`;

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

    return NextResponse.json(
      {
        ok: true,
        referenceId: created.referenceId,
        companyName: created.companyName,
        message:
          "Your business listing application has been saved for verification review in the admin queue.",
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
