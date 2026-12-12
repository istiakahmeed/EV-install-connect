import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { verifyAdminAccess } from "@/lib/auth/admin";
import { getPrisma } from "@/lib/db/prisma";

const reviewClaimSchema = z.object({
  status: z.enum(["approved", "rejected", "pending"]),
  reviewNotes: z.string().trim().max(500).optional(),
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
    const parsed = reviewClaimSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid claim review payload." },
        { status: 400 }
      );
    }

    const prisma = getPrisma();
    const existing = await prisma.businessClaim.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Profile claim record not found." },
        { status: 404 }
      );
    }

    const updated = await prisma.businessClaim.update({
      where: { id },
      data: {
        status: parsed.data.status,
        reviewNotes: parsed.data.reviewNotes ?? existing.reviewNotes,
      },
    });

    if (parsed.data.status === "approved") {
      const target =
        existing.installerId
          ? await prisma.installer.findUnique({
              where: { id: existing.installerId },
            })
          : await prisma.installer.findUnique({
              where: { slug: existing.installerSlug },
            });

      if (target) {
        const today = new Date().toISOString().slice(0, 10);
        await prisma.installer.update({
          where: { id: target.id },
          data: {
            companyClaimed: true,
            contactDetailsConfirmed: true,
            emailDisplay: target.emailDisplay ?? existing.businessEmail,
            lastUpdatedAt: today,
          },
        });
        revalidatePath(`/installers/${target.slug}`);
      }
    }

    revalidatePath("/");
    revalidatePath("/installers");

    return NextResponse.json({ ok: true, claim: updated });
  } catch (error) {
    console.error("[PATCH /api/admin/claims/[id]]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to update claim status." },
      { status: 500 }
    );
  }
}
