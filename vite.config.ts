import path from "node:path";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import vinext from "vinext";
import { kvDataAdapter } from "@vinext/cloudflare/cache/kv-data-adapter";
import { cloudflare } from "@cloudflare/vite-plugin";

const PRODUCTION_TURNSTILE_SITE_KEY = "0x4AAAAAAGw3O_EK-DADgLqi";

export default defineConfig(({ mode }) => {
  const isProd = mode === "production";
  const turnstileSiteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ||
    (isProd ? PRODUCTION_TURNSTILE_SITE_KEY : "");

  return {
    define: {
      "process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY": JSON.stringify(turnstileSiteKey),
    },
    plugins: [
      tailwindcss(),
      vinext({
        cache: {
          data: kvDataAdapter(),
        },
      }),
      cloudflare({
        viteEnvironment: {
          name: "rsc",
          childEnvironments: ["ssr"],
        },
      }),
    ],
    resolve: {
      alias: {
        "@/generated/prisma/client": path.resolve(
          import.meta.dirname,
          "src/generated/prisma-workers/client.ts"
        ),
      },
    },
    build: {
      rolldownOptions: {
        external: [
          /^cloudflare:/,
          "@prisma/adapter-better-sqlite3",
          "better-sqlite3",
        ],
      },
    },
  };
});
