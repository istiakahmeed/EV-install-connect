import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminAccess } from "@/lib/auth/admin";
import { getPrisma } from "@/lib/db/prisma";
import { parseJsonBody } from "@/lib/security/rate-limit";

const updateContactSchema = z.object({
  status: z.enum(["new", "in_progress", "resolved"]),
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
    const parsed = updateContactSchema.safeParse(parsedBody.data);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid contact message status." },
        { status: 400 }
      );
    }

    const prisma = await getPrisma();
    const existing = await prisma.contactMessage.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Contact message not found." },
        { status: 404 }
      );
    }

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: { status: parsed.data.status },
    });

    return NextResponse.json({ ok: true, contactMessage: updated });
  } catch (error) {
    console.error("[PATCH /api/admin/contacts/[id]]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to update contact message status." },
      { status: 500 }
    );
  }
}
