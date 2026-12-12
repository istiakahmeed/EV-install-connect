/**
 * UK Postcode validation and outward code extraction utilities.
 * Follows the official UK Government postcode regex structure (BS 7666).
 */
const UK_POSTCODE_REGEX =
  /^([A-Z]{1,2}\d[A-Z\d]?)\s*(\d[A-Z]{2})$/i;

const UK_OUTWARD_PREFIX_REGEX = /^([A-Z]{1,2}\d[A-Z\d]?)/i;

export function normalizeUkPostcode(raw: string): string {
  const cleaned = raw.trim().toUpperCase().replace(/\s+/g, "");
  if (cleaned.length < 5) return raw.trim().toUpperCase();
  const inward = cleaned.slice(-3);
  const outward = cleaned.slice(0, -3);
  return `${outward} ${inward}`;
}

export function isValidUkPostcode(raw: string): boolean {
  return UK_POSTCODE_REGEX.test(raw.trim());
}

export function extractPostcodeArea(raw: string): string | null {
  const trimmed = raw.trim().toUpperCase();
  const match = trimmed.match(/^([A-Z]{1,2})\d/);
  return match?.[1] ?? null;
}

export function extractOutwardCode(raw: string): string | null {
  const trimmed = raw.trim().toUpperCase();
  const match = trimmed.match(UK_OUTWARD_PREFIX_REGEX);
  return match?.[1] ?? null;
}

export function formatIsoDateUk(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}
