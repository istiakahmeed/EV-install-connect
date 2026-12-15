import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_SESSION_COOKIE,
  attachAdminSessionCookie,
  clearAdminSessionCookie,
  createAdminSessionToken,
  extractCookieValue,
  isAdminConfigured,
  isProductionEnvironment,
  verifyAdminKeyCandidate,
  verifyAdminSessionToken,
} from "@/lib/auth/admin";
import { enforceRateLimit, parseJsonBody } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";

export const dynamic = "force-dynamic";

const loginSchema = z.object({
  key: z.string().trim().min(1, "Enter your admin access key.").max(256),
  turnstileToken: z.string().max(2048).optional(),
});

export async function GET(request: Request) {
  if (!isAdminConfigured()) {
    if (isProductionEnvironment()) {
      return NextResponse.json(
        {
          ok: true,
          authenticated: false,
          notConfigured: true,
          keyRequired: true,
        },
        { status: 200 }
      );
    }
    return NextResponse.json({
      ok: true,
      authenticated: true,
      notConfigured: false,
      keyRequired: false,
    });
  }

  const token = extractCookieValue(
    request.headers.get("cookie"),
    ADMIN_SESSION_COOKIE
  );
  const authenticated = await verifyAdminSessionToken(token);

  return NextResponse.json({
    ok: true,
    authenticated,
    notConfigured: false,
    keyRequired: true,
  });
}

export async function POST(request: Request) {
  const limited = enforceRateLimit(request, {
    bucket: "admin_login",
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });
  if (limited) return limited;

  if (!isAdminConfigured()) {
    if (isProductionEnvironment()) {
      return NextResponse.json(
        {
          ok: false,
          notConfigured: true,
          error:
            "Admin access is disabled in production until ADMIN_ACCESS_KEY is configured.",
        },
        { status: 503 }
      );
    }
    return NextResponse.json({ ok: true, authenticated: true });
  }

  const parsedBody = await parseJsonBody(request);
  if (!parsedBody.ok) return parsedBody.response;

  const parsed = loginSchema.safeParse(parsedBody.data);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Enter a valid admin access key." },
      { status: 400 }
    );
  }

  const turnstileFailure = await verifyTurnstileToken({
    request,
    token: parsed.data.turnstileToken,
    expectedAction: "admin_login",
  });
  if (turnstileFailure) return turnstileFailure;

  const valid = await verifyAdminKeyCandidate(parsed.data.key);
  if (!valid) {
    return NextResponse.json(
      { ok: false, error: "Invalid admin access key.", requiresKey: true },
      { status: 401 }
    );
  }

  const token = await createAdminSessionToken();
  const response = NextResponse.json({ ok: true, authenticated: true });
  return attachAdminSessionCookie(response, token);
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true, authenticated: false });
  return clearAdminSessionCookie(response);
}
