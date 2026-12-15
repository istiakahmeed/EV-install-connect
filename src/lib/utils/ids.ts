/**
 * Generates collision-resistant reference IDs safe for Cloudflare Workers
 * (where Date.now() can remain unchanged across concurrent/same-tick I/O).
 */
export function generateReferenceId(prefix: string): string {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  const randomSuffix = Array.from(bytes, (b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 6)
    .toUpperCase();
  const timestamp = Date.now().toString(36).toUpperCase();
  return `${prefix}-${timestamp}-${randomSuffix}`;
}
