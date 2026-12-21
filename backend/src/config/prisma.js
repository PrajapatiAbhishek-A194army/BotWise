
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.ts";

// Stores the PostgreSQL connection string loaded from environment variables.
const connectionString = process.env.DATABASE_URL;

// Fails fast at startup if the database connection URL is missing.
if (!connectionString) {
  throw new Error("DATABASE_URL is not defined in the environment variables.");
}

// Creates the Prisma PostgreSQL driver adapter to connect Prisma to the pg driver.
const adapter = new PrismaPg({
  connectionString,
});

// Creates a shared PrismaClient instance so all services reuse the same connection setup.
const prisma = new PrismaClient({
  adapter,
});

export default prisma;
