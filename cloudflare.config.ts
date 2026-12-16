import { bindings, defineConfig, defineWorker } from "cf/config";

const LOCAL_PLACEHOLDER_D1_ID = "11111111-1111-4111-8111-111111111111";
const PRODUCTION_D1_ID = "10b5a9b8-3c4f-4f41-9e40-96d0f454cf36";
const PRODUCTION_KV_CACHE_ID = "4320b5a00d8d45bcafe17da9b115214c";
const PRODUCTION_TURNSTILE_SITE_KEY = "0x4AAAAAAGw3O_EK-DADgLqi";
const PRODUCTION_GA_MEASUREMENT_ID = "G-BE559THYD6";
const PRODUCTION_GA4_PROPERTY_ID = "570073223";

export default defineConfig(({ mode }) => {
  const isProduction = mode === "production";
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim() || undefined;
  const databaseName =
    process.env.CLOUDFLARE_D1_DATABASE_NAME?.trim() || "ev-install-connect-db";
  const configuredDatabaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const databaseId =
    configuredDatabaseId ||
    (isProduction ? PRODUCTION_D1_ID : LOCAL_PLACEHOLDER_D1_ID);

  return {
    accountId,
    worker: defineWorker({
      name: isProduction ? "ev-install-connect" : "ev-install-connect-dev",
      entrypoint: "vinext/server/fetch-handler",
      compatibilityDate: "2026-12-08",
      compatibilityFlags: ["nodejs_compat"],
      domains: isProduction
        ? ["evinstallconnect.com", "www.evinstallconnect.com"]
        : [],
      observability: {
        enabled: true,
        logs: {
          enabled: true,
          headSamplingRate: 1,
          invocationLogs: true,
        },
        traces: {
          enabled: true,
          headSamplingRate: 1,
        },
      },
      assets: {
        notFoundHandling: "none",
      },
      env: {
        ASSETS: bindings.assets(),
        DB: bindings.d1({
          name: databaseName,
          ...(databaseId ? { id: databaseId } : {}),
        }),
        VINEXT_KV_CACHE: bindings.kv({
          id:
            process.env.CLOUDFLARE_KV_CACHE_ID?.trim() ||
            PRODUCTION_KV_CACHE_ID,
        }),
        EMAIL: bindings.sendEmail(),
        NEXT_PUBLIC_SITE_URL: bindings.text(
          process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
            "https://evinstallconnect.com"
        ),
        NEXT_PUBLIC_DEMO_MODE: bindings.text(
          process.env.NEXT_PUBLIC_DEMO_MODE?.trim() || "false"
        ),
        NEXT_PUBLIC_TURNSTILE_SITE_KEY: bindings.text(
          process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ||
            (isProduction ? PRODUCTION_TURNSTILE_SITE_KEY : "")
        ),
        TURNSTILE_HOSTNAMES: bindings.text(
          process.env.TURNSTILE_HOSTNAMES?.trim() ||
            "evinstallconnect.com,www.evinstallconnect.com,ev-install-connect.khalid100umar.workers.dev"
        ),
        NEXT_PUBLIC_CONTACT_EMAIL: bindings.text(
          process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
            "support@evinstallconnect.com"
        ),
        NEXT_PUBLIC_EDITORIAL_EMAIL: bindings.text(
          process.env.NEXT_PUBLIC_EDITORIAL_EMAIL?.trim() ||
            "support@evinstallconnect.com"
        ),
        EMAIL_FROM: bindings.text(
          process.env.EMAIL_FROM?.trim() ||
            "EVInstallConnect <noreply@evinstallconnect.com>"
        ),
        ADMIN_NOTIFICATION_EMAIL: bindings.text(
          process.env.ADMIN_NOTIFICATION_EMAIL?.trim() ||
            "support@evinstallconnect.com"
        ),
        NEXT_PUBLIC_GA_MEASUREMENT_ID: bindings.text(
          process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ||
            PRODUCTION_GA_MEASUREMENT_ID
        ),
        GA4_PROPERTY_ID: bindings.text(
          process.env.GA4_PROPERTY_ID?.trim() || PRODUCTION_GA4_PROPERTY_ID
        ),
      },
    }),
  };
});
