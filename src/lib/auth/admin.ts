import { NextResponse } from "next/server";

/**
 * Simple header-based guard for /api/admin/* endpoints.
 * When ADMIN_ACCESS_KEY is unset (default local dev), access is open.
 * When ADMIN_ACCESS_KEY is set, requests must supply matching `x-admin-key`.
 */
export function verifyAdminAccess(request: Request): NextResponse | null {
  const configuredKey = process.env.ADMIN_ACCESS_KEY?.trim();
  if (!configuredKey) {
    return null;
  }

  const provided = request.headers.get("x-admin-key")?.trim();
  if (provided !== configuredKey) {
    return NextResponse.json(
      {
        ok: false,
        error: "Valid admin access key required.",
        requiresKey: true,
      },
      { status: 401 }
    );
  }

  return null;
}

export function isAdminKeyRequired(): boolean {
  return Boolean(process.env.ADMIN_ACCESS_KEY?.trim());
}
