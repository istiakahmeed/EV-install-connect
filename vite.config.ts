import path from "node:path";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import vinext from "vinext";
import { kvDataAdapter } from "@vinext/cloudflare/cache/kv-data-adapter";
import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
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
});
