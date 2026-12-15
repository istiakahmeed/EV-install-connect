import { NextResponse } from "next/server";

export const ADMIN_SESSION_COOKIE = "evic_admin_session";
const SESSION_TTL_SECONDS = 12 * 60 * 60; // 12 hours

const textEncoder = new TextEncoder();

function getConfiguredAdminKey(): string {
  return process.env.ADMIN_ACCESS_KEY?.trim() ?? "";
}

function getSigningSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET?.trim() || getConfiguredAdminKey()
  );
}

export function isProductionEnvironment(): boolean {
  return process.env.NODE_ENV === "production";
}

export function isAdminConfigured(): boolean {
  return Boolean(getConfiguredAdminKey());
}

/**
 * In production, admin access always requires a configured ADMIN_ACCESS_KEY (fail-closed).
 * In local development, access is open only when ADMIN_ACCESS_KEY is unset.
 */
export function isAdminKeyRequired(): boolean {
  return isProductionEnvironment() || isAdminConfigured();
}

function constantTimeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  }
  return diff === 0;
}

async function sha256(value: string): Promise<Uint8Array> {
  const buf = await crypto.subtle.digest("SHA-256", textEncoder.encode(value));
  return new Uint8Array(buf);
}

export async function verifyAdminKeyCandidate(candidate: string): Promise<boolean> {
  const configured = getConfiguredAdminKey();
  if (!configured || !candidate) return false;
  // Hash both sides to fixed 32-byte digests before constant-time comparison so length never leaks.
  const [a, b] = await Promise.all([sha256(candidate), sha256(configured)]);
  return constantTimeEqualBytes(a, b);
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i] ?? 0);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(input: string): Uint8Array | null {
  try {
    const padded = input
      .replace(/-/g, "+")
      .replace(/_/g, "/")
      .padEnd(Math.ceil(input.length / 4) * 4, "=");
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function hmacSign(payload: string, secret: string): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    "raw",
    textEncoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, textEncoder.encode(payload));
  return new Uint8Array(sig);
}

export async function createAdminSessionToken(): Promise<string> {
  const secret = getSigningSecret();
  if (!secret) {
    throw new Error("ADMIN_ACCESS_KEY must be set to issue admin sessions.");
  }

  const now = Math.floor(Date.now() / 1000);
  const nonceBytes = new Uint8Array(12);
  crypto.getRandomValues(nonceBytes);

  const payload = JSON.stringify({
    v: 1,
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
    jti: toBase64Url(nonceBytes),
  });
  const encodedPayload = toBase64Url(textEncoder.encode(payload));
  const signature = await hmacSign(encodedPayload, secret);
  return `${encodedPayload}.${toBase64Url(signature)}`;
}

export async function verifyAdminSessionToken(
  token: string | undefined | null
): Promise<boolean> {
  if (!token) return false;
  const secret = getSigningSecret();
  if (!secret) return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [encodedPayload, encodedSig] = parts;
  if (!encodedPayload || !encodedSig) return false;

  const providedSig = fromBase64Url(encodedSig);
  if (!providedSig) return false;

  const expectedSig = await hmacSign(encodedPayload, secret);
  if (!constantTimeEqualBytes(providedSig, expectedSig)) return false;

  const payloadBytes = fromBase64Url(encodedPayload);
  if (!payloadBytes) return false;

  try {
    const parsed = JSON.parse(new TextDecoder().decode(payloadBytes)) as {
      v?: number;
      exp?: number;
    };
    const now = Math.floor(Date.now() / 1000);
    return parsed.v === 1 && typeof parsed.exp === "number" && parsed.exp > now;
  } catch {
    return false;
  }
}

export function extractCookieValue(
  cookieHeader: string | null,
  name: string
): string | null {
  if (!cookieHeader) return null;
  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const idx = pair.indexOf("=");
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    if (key === name) {
      const rawValue = pair.slice(idx + 1).trim();
      try {
        return decodeURIComponent(rawValue);
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function attachAdminSessionCookie(
  response: NextResponse,
  token: string
): NextResponse {
  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: isProductionEnvironment(),
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
  return response;
}

export function clearAdminSessionCookie(response: NextResponse): NextResponse {
  response.cookies.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "strict",
    secure: isProductionEnvironment(),
    path: "/",
    maxAge: 0,
  });
  return response;
}

/**
 * Authorizes /api/admin/* endpoints via:
 * 1. Signed HttpOnly session cookie (`evic_admin_session`), or
 * 2. Constant-time checked `x-admin-key` header (for scripts/automation).
 * Fails closed with 503 in production if ADMIN_ACCESS_KEY is not configured.
 */
export async function verifyAdminAccess(
  request: Request
): Promise<NextResponse | null> {
  const configured = isAdminConfigured();

  if (!configured) {
    if (isProductionEnvironment()) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Admin console is locked: configure ADMIN_ACCESS_KEY in your production environment.",
          notConfigured: true,
        },
        { status: 503 }
      );
    }
    return null;
  }

  const cookieToken = extractCookieValue(
    request.headers.get("cookie"),
    ADMIN_SESSION_COOKIE
  );
  if (await verifyAdminSessionToken(cookieToken)) {
    return null;
  }

  const headerKey = request.headers.get("x-admin-key")?.trim();
  if (headerKey && (await verifyAdminKeyCandidate(headerKey))) {
    return null;
  }

  return NextResponse.json(
    {
      ok: false,
      error: "Admin authentication required.",
      requiresKey: true,
    },
    { status: 401 }
  );
}
