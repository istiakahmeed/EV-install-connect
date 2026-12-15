import { NextResponse } from "next/server";
import { getClientIp } from "@/lib/security/rate-limit";

export type TurnstileAction =
  | "quote_request"
  | "business_register"
  | "business_claim"
  | "contact_enquiry"
  | "admin_login";

interface TurnstileSiteverifyResponse {
  success: boolean;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
}

function getExpectedHostnames(): Set<string> {
  return new Set(
    (process.env.TURNSTILE_HOSTNAMES ?? "")
      .split(",")
      .map((h) => h.trim().toLowerCase())
      .filter(Boolean)
  );
}

export function isTurnstileEnabled(): boolean {
  return Boolean(
    process.env.TURNSTILE_SECRET?.trim() ||
      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim()
  );
}

/**
 * Canonical server-side Cloudflare Turnstile Siteverify check.
 * Enforces:
 * - HTTP 200 & valid JSON from challenges.cloudflare.com
 * - result.success === true
 * - result.action === expectedAction
 * - result.hostname in TURNSTILE_HOSTNAMES allowlist
 * Fails closed whenever Turnstile is enabled.
 */
export async function verifyTurnstileToken(params: {
  request: Request;
  token: string | undefined | null;
  expectedAction: TurnstileAction;
}): Promise<NextResponse | null> {
  const secret = process.env.TURNSTILE_SECRET?.trim();
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();

  // If neither secret nor site key is configured, Turnstile is inactive.
  if (!secret && !siteKey) {
    return null;
  }

  // If site key is enabled on the client but secret is missing server-side, fail closed.
  if (!secret) {
    console.error(
      JSON.stringify({
        event: "turnstile_misconfigured",
        reason: "TURNSTILE_SECRET is missing while site key is set",
        action: params.expectedAction,
      })
    );
    return NextResponse.json(
      {
        ok: false,
        code: "BOT_CHECK_UNAVAILABLE",
        error: "Bot verification is temporarily unavailable. Please try again shortly.",
      },
      { status: 503 }
    );
  }

  const expectedHostnames = getExpectedHostnames();
  const token = params.token;

  if (
    typeof token !== "string" ||
    token.length === 0 ||
    token.length > 2048 ||
    expectedHostnames.size === 0
  ) {
    return NextResponse.json(
      {
        ok: false,
        code: "BOT_VERIFICATION_FAILED",
        error: "Please complete the human verification check and try again.",
      },
      { status: 403 }
    );
  }

  const clientIp = getClientIp(params.request);
  const formBody = new URLSearchParams({
    secret,
    response: token,
    ...(clientIp && clientIp !== "unknown" ? { remoteip: clientIp } : {}),
  });

  let result: TurnstileSiteverifyResponse;
  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        signal: AbortSignal.timeout(10_000),
        body: formBody,
      }
    );

    if (!response.ok) {
      throw new Error(`siteverify returned HTTP ${response.status}`);
    }

    result = (await response.json()) as TurnstileSiteverifyResponse;
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "turnstile_siteverify_error",
        action: params.expectedAction,
        message: error instanceof Error ? error.message : String(error),
      })
    );
    return NextResponse.json(
      {
        ok: false,
        code: "BOT_VERIFICATION_FAILED",
        error: "Unable to verify security check. Please retry.",
      },
      { status: 403 }
    );
  }

  const returnedHostname = (result.hostname ?? "").trim().toLowerCase();
  if (
    result.success !== true ||
    result.action !== params.expectedAction ||
    !expectedHostnames.has(returnedHostname)
  ) {
    console.warn(
      JSON.stringify({
        event: "turnstile_rejected",
        expectedAction: params.expectedAction,
        returnedAction: result.action ?? null,
        returnedHostname,
        errorCodes: result["error-codes"] ?? [],
      })
    );
    return NextResponse.json(
      {
        ok: false,
        code: "BOT_VERIFICATION_FAILED",
        error: "Security verification did not pass. Please refresh the check and try again.",
      },
      { status: 403 }
    );
  }

  return null;
}
