import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const storage = globalThis as typeof globalThis & { shopDb?: PrismaClient };

export function db() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("Database not configured");
  return storage.shopDb ??= new PrismaClient({
    adapter: new PrismaPg({ connectionString, max: 4, connectionTimeoutMillis: 8000 }),
  });
}
