import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { getActiveDatabaseMode, getPrisma } from "@/lib/db/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const startedAt = Date.now();
  try {
    const [prisma, databaseMode] = await Promise.all([
      getPrisma(),
      getActiveDatabaseMode(),
    ]);
    const [cityCount, installerCount] = await Promise.all([
      prisma.city.count(),
      prisma.installer.count(),
    ]);

    return NextResponse.json(
      {
        ok: true,
        status: "healthy",
        service: siteConfig.name,
        databaseMode,
        demoMode: siteConfig.isDemoMode,
        counts: {
          cities: cityCount,
          installers: installerCount,
        },
        latencyMs: Date.now() - startedAt,
        timestamp: new Date().toISOString(),
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "healthcheck_failed",
        message: error instanceof Error ? error.message : String(error),
      })
    );
    return NextResponse.json(
      {
        ok: false,
        status: "degraded",
        service: siteConfig.name,
        error: "Database connectivity check failed.",
        latencyMs: Date.now() - startedAt,
        timestamp: new Date().toISOString(),
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  }
}
