import path from "node:path";
import { PrismaD1 } from "@prisma/adapter-d1";
import { PrismaClient } from "@/generated/prisma/client";

export type AppPrismaClient = PrismaClient;
export type D1Binding = ConstructorParameters<typeof PrismaD1>[0];
export type DatabaseMode =
  | "cloudflare-d1-binding"
  | "cloudflare-d1-http"
  | "local-sqlite";

const globalForPrisma = globalThis as unknown as {
  __evicPrisma?: PrismaClient;
};

function isCloudflareWorkersRuntime(): boolean {
  return (
    typeof navigator !== "undefined" &&
    navigator.userAgent === "Cloudflare-Workers"
  );
}

async function resolveWorkersD1Binding(): Promise<D1Binding | null> {
  if (!isCloudflareWorkersRuntime()) {
    return null;
  }

  try {
    // webpackIgnore prevents Next.js Node builds from failing on the Cloudflare builtin;
    // Vite + @cloudflare/vite-plugin resolves "cloudflare:workers" natively for Workers.
    const cfWorkers = (await import(
      /* webpackIgnore: true */ "cloudflare:workers"
    )) as { env?: { DB?: D1Binding } };
    return cfWorkers?.env?.DB ?? null;
  } catch {
    return null;
  }
}

function getD1HttpConfig(): {
  token: string;
  accountId: string;
  databaseId: string;
} | null {
  const token = process.env.CLOUDFLARE_D1_TOKEN?.trim();
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId =
    process.env.CLOUDFLARE_D1_DATABASE_ID?.trim() ||
    process.env.CLOUDFLARE_DATABASE_ID?.trim();

  if (token && accountId && databaseId) {
    return { token, accountId, databaseId };
  }
  return null;
}

function resolveLocalSqliteUrl(): string {
  const raw = process.env.DATABASE_URL?.trim() || "file:./prisma/dev.db";
  if (raw === ":memory:") return raw;

  if (raw.startsWith("file:")) {
    const filePath = raw.slice("file:".length);
    if (path.isAbsolute(filePath)) {
      return `file:${filePath}`;
    }
    return `file:${path.resolve(process.cwd(), filePath)}`;
  }

  return raw;
}

async function createNodePrismaClient(): Promise<PrismaClient> {
  const d1Http = getD1HttpConfig();
  if (d1Http) {
    const d1HttpAdapter = new PrismaD1({
      CLOUDFLARE_D1_TOKEN: d1Http.token,
      CLOUDFLARE_ACCOUNT_ID: d1Http.accountId,
      CLOUDFLARE_DATABASE_ID: d1Http.databaseId,
    });
    return new PrismaClient({ adapter: d1HttpAdapter });
  }

  // Dynamically imported only in Node.js (externalized in vite.config.ts for Cloudflare Workers).
  const { PrismaBetterSqlite3 } = await import(
    "@prisma/adapter-better-sqlite3"
  );

  const sqliteAdapter = new PrismaBetterSqlite3({
    url: resolveLocalSqliteUrl(),
  });
  return new PrismaClient({ adapter: sqliteAdapter });
}

/**
 * Returns a PrismaClient backed by:
 * 1. Explicit or native Cloudflare Workers D1 binding (`env.DB` via `cloudflare:workers`),
 * 2. Remote Cloudflare D1 HTTP API (`CLOUDFLARE_D1_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` + `CLOUDFLARE_D1_DATABASE_ID`), or
 * 3. Local SQLite file via `@prisma/adapter-better-sqlite3` (Node.js local dev & build).
 */
export async function getPrisma(d1Binding?: D1Binding): Promise<PrismaClient> {
  if (d1Binding) {
    const adapter = new PrismaD1(d1Binding);
    return new PrismaClient({ adapter });
  }

  const workersBinding = await resolveWorkersD1Binding();
  if (workersBinding) {
    // Instantiate per-request in Workers so D1 I/O bindings never leak across requests.
    const adapter = new PrismaD1(workersBinding);
    return new PrismaClient({ adapter });
  }

  if (!globalForPrisma.__evicPrisma) {
    globalForPrisma.__evicPrisma = await createNodePrismaClient();
  }

  return globalForPrisma.__evicPrisma;
}

export async function getActiveDatabaseMode(): Promise<DatabaseMode> {
  const workersBinding = await resolveWorkersD1Binding();
  if (workersBinding) {
    return "cloudflare-d1-binding";
  }
  return getD1HttpConfig() ? "cloudflare-d1-http" : "local-sqlite";
}
