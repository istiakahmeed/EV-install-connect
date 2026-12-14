import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig(({ mode }) => {
  const isProduction = mode === "production";
  const databaseName =
    process.env.CLOUDFLARE_D1_DATABASE_NAME ?? "ev-install-connect-db";
  const databaseId =
    process.env.CLOUDFLARE_D1_DATABASE_ID ||
    "11111111-1111-4111-8111-111111111111";

  return {
    accountId: process.env.CLOUDFLARE_ACCOUNT_ID || undefined,
    worker: defineWorker({
      name: isProduction ? "ev-install-connect" : "ev-install-connect-dev",
      entrypoint: "vinext/server/fetch-handler",
      compatibilityDate: "2026-12-08",
      compatibilityFlags: ["nodejs_compat"],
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
      },
    }),
  };
});
