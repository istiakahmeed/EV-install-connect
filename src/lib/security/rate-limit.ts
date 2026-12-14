import { NextResponse } from "next/server";

interface BucketRecord {
  timestamps: number[];
}

const globalForRateLimit = globalThis as unknown as {
  __evicRateLimitStore?: Map<string, BucketRecord>;
};

const store: Map<string, BucketRecord> =
  globalForRateLimit.__evicRateLimitStore ??
  (globalForRateLimit.__evicRateLimitStore = new Map());

const MAX_STORE_ENTRIES = 2000;

export function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

export interface RateLimitConfig {
  bucket: string;
  limit: number;
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function checkRateLimit(
  request: Request,
  config: RateLimitConfig
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - config.windowMs;
  const ip = getClientIp(request);
  const key = `${config.bucket}:${ip}`;

  if (store.size > MAX_STORE_ENTRIES) {
    for (const [entryKey, record] of store.entries()) {
      const fresh = record.timestamps.filter((ts) => ts > windowStart);
      if (fresh.length === 0) {
        store.delete(entryKey);
      } else {
        record.timestamps = fresh;
      }
    }
  }

  const existing = store.get(key) ?? { timestamps: [] };
  existing.timestamps = existing.timestamps.filter((ts) => ts > windowStart);

  if (existing.timestamps.length >= config.limit) {
    const oldest = existing.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + config.windowMs - now) / 1000)
    );
    store.set(key, existing);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  existing.timestamps.push(now);
  store.set(key, existing);

  return {
    allowed: true,
    remaining: Math.max(0, config.limit - existing.timestamps.length),
    retryAfterSeconds: 0,
  };
}

export function enforceRateLimit(
  request: Request,
  config: RateLimitConfig
): NextResponse | null {
  const result = checkRateLimit(request, config);
  if (result.allowed) return null;

  return NextResponse.json(
    {
      ok: false,
      code: "RATE_LIMITED",
      error:
        "Too many requests from your connection. Please wait a moment and try again.",
    },
    {
      status: 429,
      headers: {
        "Retry-After": String(result.retryAfterSeconds),
      },
    }
  );
}

export async function parseJsonBody(
  request: Request
): Promise<{ ok: true; data: unknown } | { ok: false; response: NextResponse }> {
  try {
    const data: unknown = await request.json();
    return { ok: true, data };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400 }
      ),
    };
  }
}
