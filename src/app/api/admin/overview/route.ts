import { NextResponse } from "next/server";
import { verifyAdminAccess } from "@/lib/auth/admin";
import { getActiveDatabaseMode, getPrisma } from "@/lib/db/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const denied = verifyAdminAccess(request);
  if (denied) return denied;

  try {
    const prisma = getPrisma();

    const [
      installers,
      cityCount,
      quotes,
      registrations,
      claims,
    ] = await Promise.all([
      prisma.installer.findMany({
        include: {
          certifications: true,
          _count: { select: { quoteMatches: true, claims: true } },
        },
        orderBy: [{ updatedAt: "desc" }, { name: "asc" }],
      }),
      prisma.city.count(),
      prisma.quoteRequest.findMany({
        include: {
          matches: {
            include: {
              installer: {
                select: { id: true, slug: true, name: true, cityName: true },
              },
            },
            orderBy: { matchScore: "desc" },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
      prisma.businessRegistration.findMany({
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
      prisma.businessClaim.findMany({
        include: {
          installer: {
            select: {
              id: true,
              slug: true,
              name: true,
              cityName: true,
              companyClaimed: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
    ]);

    const verifiedInstallers = installers.filter(
      (item) => item.certificationIndependentlyVerified
    ).length;

    return NextResponse.json({
      ok: true,
      databaseMode: getActiveDatabaseMode(),
      counts: {
        installers: installers.length,
        verifiedInstallers,
        cities: cityCount,
        quotes: quotes.length,
        pendingRegistrations: registrations.filter(
          (r) => r.status === "pending"
        ).length,
        pendingClaims: claims.filter((c) => c.status === "pending").length,
      },
      quotes,
      registrations,
      claims,
      installers,
    });
  } catch (error) {
    console.error("[GET /api/admin/overview]", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load admin overview." },
      { status: 500 }
    );
  }
}
