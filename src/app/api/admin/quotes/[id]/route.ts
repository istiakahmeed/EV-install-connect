import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminAccess } from "@/lib/auth/admin";
import { getPrisma } from "@/lib/db/prisma";

const updateQuoteSchema = z.object({
  status: z.enum(["new", "matched", "contacted", "closed"]),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = verifyAdminAccess(request);
  if (denied) return denied;

  try {
    const { id } = await context.params;
    const body: unknown = await request.json();
    const parsed = updateQuoteSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid quote status." },
        { status: 400 }
      );
    }

    const prisma = getPrisma();
    const updated = await prisma.quoteRequest.update({
      where: { id },
      data: { status: parsed.data.status },
    });

    return NextResponse.json({ ok: true, quote: updated });
  } catch (error) {
    console.error("[PATCH /api/admin/quotes/[id]]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to update quote status." },
      { status: 500 }
    );
  }
}
