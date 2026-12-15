import { NextResponse } from "next/server";
import { verifyAdminAccess } from "@/lib/auth/admin";
import { getActiveDatabaseMode, getPrisma } from "@/lib/db/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const denied = await verifyAdminAccess(request);
  if (denied) return denied;

  try {
    const [prisma, databaseMode] = await Promise.all([
      getPrisma(),
      getActiveDatabaseMode(),
    ]);

    const [
      installers,
      cities,
      quotes,
      registrations,
      claims,
      contactMessages,
      totalQuotes,
      pendingRegistrations,
      pendingClaims,
      newContactMessages,
    ] = await Promise.all([
      prisma.installer.findMany({
        include: {
          certifications: true,
          _count: { select: { quoteMatches: true, claims: true } },
        },
        orderBy: [{ isDemoRecord: "asc" }, { updatedAt: "desc" }, { name: "asc" }],
      }),
      prisma.city.findMany({
        select: { slug: true, name: true, region: true },
        orderBy: { name: "asc" },
      }),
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
        take: 100,
      }),
      prisma.businessRegistration.findMany({
        orderBy: { createdAt: "desc" },
        take: 15000,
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
        take: 100,
      }),
      prisma.contactMessage.findMany({
        orderBy: { createdAt: "desc" },
        take: 100,
      }),
      prisma.quoteRequest.count(),
      prisma.businessRegistration.count({ where: { status: "pending" } }),
      prisma.businessClaim.count({ where: { status: "pending" } }),
      prisma.contactMessage.count({ where: { status: "new" } }),
    ]);

    const verifiedInstallers = installers.filter(
      (item) => item.certificationIndependentlyVerified
    ).length;
    const demoInstallers = installers.filter((item) => item.isDemoRecord).length;

    return NextResponse.json({
      ok: true,
      databaseMode,
      counts: {
        installers: installers.length,
        liveInstallers: installers.length - demoInstallers,
        demoInstallers,
        verifiedInstallers,
        cities: cities.length,
        quotes: totalQuotes,
        pendingRegistrations,
        pendingClaims,
        newContactMessages,
      },
      cities,
      quotes,
      registrations,
      claims,
      contactMessages,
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
