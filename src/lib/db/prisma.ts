import path from "node:path";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaD1 } from "@prisma/adapter-d1";
import { PrismaClient } from "@/generated/prisma/client";

export type AppPrismaClient = PrismaClient;
export type D1Binding = ConstructorParameters<typeof PrismaD1>[0];

const globalForPrisma = globalThis as unknown as {
  __evicPrisma?: PrismaClient;
};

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

function createNodePrismaClient(): PrismaClient {
  const cfToken = process.env.CLOUDFLARE_D1_TOKEN?.trim();
  const cfAccountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const cfDatabaseId = process.env.CLOUDFLARE_DATABASE_ID?.trim();

  if (cfToken && cfAccountId && cfDatabaseId) {
    const d1HttpAdapter = new PrismaD1({
      CLOUDFLARE_D1_TOKEN: cfToken,
      CLOUDFLARE_ACCOUNT_ID: cfAccountId,
      CLOUDFLARE_DATABASE_ID: cfDatabaseId,
    });
    return new PrismaClient({ adapter: d1HttpAdapter });
  }

  const sqliteAdapter = new PrismaBetterSqlite3({
    url: resolveLocalSqliteUrl(),
  });
  return new PrismaClient({ adapter: sqliteAdapter });
}

/**
 * Returns a PrismaClient backed by:
 * 1. Cloudflare D1 Worker binding (when `d1Binding` is supplied in Workers runtime),
 * 2. Remote Cloudflare D1 HTTP API (when CLOUDFLARE_D1_TOKEN/ACCOUNT_ID/DATABASE_ID are set), or
 * 3. Local SQLite file via `@prisma/adapter-better-sqlite3` (default local dev & build).
 */
export function getPrisma(d1Binding?: D1Binding): PrismaClient {
  if (d1Binding) {
    const adapter = new PrismaD1(d1Binding);
    return new PrismaClient({ adapter });
  }

  if (!globalForPrisma.__evicPrisma) {
    globalForPrisma.__evicPrisma = createNodePrismaClient();
  }

  return globalForPrisma.__evicPrisma;
}

export function getActiveDatabaseMode():
  | "cloudflare-d1-http"
  | "local-sqlite" {
  const hasD1Http = Boolean(
    process.env.CLOUDFLARE_D1_TOKEN?.trim() &&
      process.env.CLOUDFLARE_ACCOUNT_ID?.trim() &&
      process.env.CLOUDFLARE_DATABASE_ID?.trim()
  );
  return hasD1Http ? "cloudflare-d1-http" : "local-sqlite";
}
