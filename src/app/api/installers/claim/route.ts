import { NextResponse } from "next/server";
import { businessClaimSchema } from "@/lib/validation/forms";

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

    if (parsed.data.companyWebsiteHp) {
      return NextResponse.json({ ok: true, referenceId: "EVC-RECEIVED" });
    }

    const referenceId = `EVC-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message:
          "Your profile claim request has been logged. Our team verifies business ownership before granting profile access.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your claim request right now.",
      },
      { status: 500 }
    );
  }
}
