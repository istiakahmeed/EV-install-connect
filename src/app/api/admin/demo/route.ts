import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyAdminAccess } from "@/lib/auth/admin";
import { getPrisma } from "@/lib/db/prisma";

export async function DELETE(request: Request) {
  const denied = await verifyAdminAccess(request);
  if (denied) return denied;

  try {
    const prisma = await getPrisma();
    const demoRows = await prisma.installer.findMany({
      where: { isDemoRecord: true },
      select: { slug: true, citySlug: true },
    });

    const deleted = await prisma.installer.deleteMany({
      where: { isDemoRecord: true },
    });

    revalidatePath("/");
    revalidatePath("/installers");
    revalidatePath("/ev-charger-installers");
    revalidatePath("/sitemap.xml");

    const touchedCities = new Set(demoRows.map((r) => r.citySlug));
    for (const citySlug of touchedCities) {
      revalidatePath(`/ev-charger-installers/${citySlug}`);
    }
    for (const row of demoRows) {
      revalidatePath(`/installers/${row.slug}`);
    }

    return NextResponse.json({
      ok: true,
      deletedCount: deleted.count,
    });
  } catch (error) {
    console.error("[DELETE /api/admin/demo]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to purge demonstration listings." },
      { status: 500 }
    );
  }
}
