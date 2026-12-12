import { NextResponse } from "next/server";
import { businessRegistrationSchema } from "@/lib/validation/forms";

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

    if (parsed.data.companyWebsiteHp) {
      return NextResponse.json({ ok: true, referenceId: "EVB-RECEIVED" });
    }

    const referenceId = `EVB-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        companyName: parsed.data.companyName,
        message:
          "Your business listing application has been recorded for verification review.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to submit your application right now.",
      },
      { status: 500 }
    );
  }
}
