import { NextResponse } from "next/server";
import { verifyAdminAccess } from "@/lib/auth/admin";
import {
  fetchGa4AnalyticsDashboard,
  normalizeRange,
} from "@/lib/analytics/ga4-server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const denied = await verifyAdminAccess(request);
  if (denied) return denied;

  try {
    const { searchParams } = new URL(request.url);
    const range = normalizeRange(searchParams.get("range"));
    const payload = await fetchGa4AnalyticsDashboard(range);
    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("[GET /api/admin/analytics]", error);
    const message =
      error instanceof Error
        ? error.message
        : "Unable to query Google Analytics Data API.";
    return NextResponse.json(
      {
        ok: false,
        error: message,
      },
      { status: 502 }
    );
  }
}
