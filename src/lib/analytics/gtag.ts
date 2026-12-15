/**
 * Lightweight GA4 (gtag.js) helpers.
 * The script only loads when NEXT_PUBLIC_GA_MEASUREMENT_ID is set at build time,
 * and Consent Mode v2 defaults analytics storage to "denied" until the visitor accepts.
 */

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";

export const CONSENT_STORAGE_KEY = "evic_analytics_consent_v1";

export type ConsentChoice = "granted" | "denied";

type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFn;
  }
}

export function isAnalyticsEnabled(): boolean {
  return GA_MEASUREMENT_ID.length > 0;
}

function gtag(...args: unknown[]) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag(...args);
}

export function readStoredConsent(): ConsentChoice | null {
  try {
    const value = localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function updateConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // ignore storage errors
  }
  gtag("consent", "update", {
    analytics_storage: choice,
  });
  window.dispatchEvent(new CustomEvent("evic:consent", { detail: choice }));
}

export function trackPageView(path: string) {
  if (!isAnalyticsEnabled()) return;
  gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(
  name: string,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (!isAnalyticsEnabled()) return;
  gtag("event", name, params);
}
