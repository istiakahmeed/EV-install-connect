import { NextResponse } from "next/server";
import { searchInstallers } from "@/lib/data/repository";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = (searchParams.get("q") ?? "").trim().slice(0, 80);
    const city = (searchParams.get("city") ?? "").trim().toLowerCase().slice(0, 40);
    const limitRaw = Number.parseInt(searchParams.get("limit") ?? "12", 10);
    const limit = Number.isFinite(limitRaw)
      ? Math.max(1, Math.min(limitRaw, 18))
      : 12;

    const result = await searchInstallers({
      query: q,
      city,
      page: 1,
      pageSize: limit,
    });

    return NextResponse.json(
      {
        items: result.items,
        total: result.total,
      },
      {
        headers: {
          "Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("[api/installers/search] error:", error);
    return NextResponse.json(
      { items: [], total: 0, error: "Unable to search installers right now." },
      { status: 500 }
    );
  }
}
