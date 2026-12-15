import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminAccess } from "@/lib/auth/admin";
import { getPrisma } from "@/lib/db/prisma";
import { parseJsonBody } from "@/lib/security/rate-limit";

const bulkQuotesSchema = z.object({
  ids: z.array(z.string().min(1)).min(1).max(100),
  action: z.enum(["status", "delete"]).default("status"),
  status: z.enum(["new", "matched", "contacted", "closed"]).optional(),
});

export async function POST(request: Request) {
  const denied = await verifyAdminAccess(request);
  if (denied) return denied;

  const parsedBody = await parseJsonBody(request);
  if (!parsedBody.ok) return parsedBody.response;

  try {
    const parsed = bulkQuotesSchema.safeParse(parsedBody.data);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid bulk quote payload." },
        { status: 400 }
      );
    }

    const { ids, action, status } = parsed.data;
    const prisma = await getPrisma();

    if (action === "delete") {
      const deleted = await prisma.quoteRequest.deleteMany({
        where: { id: { in: ids } },
      });
      return NextResponse.json({
        ok: true,
        action,
        affected: deleted.count,
      });
    }

    if (!status) {
      return NextResponse.json(
        { ok: false, error: "Target status is required." },
        { status: 400 }
      );
    }

    const updated = await prisma.quoteRequest.updateMany({
      where: { id: { in: ids } },
      data: { status },
    });

    return NextResponse.json({
      ok: true,
      action,
      status,
      affected: updated.count,
    });
  } catch (error) {
    console.error("[POST /api/admin/quotes/bulk]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to process bulk quote action." },
      { status: 500 }
    );
  }
}
