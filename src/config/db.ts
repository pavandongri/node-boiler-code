import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { logger } from "logger/app.logger";
import { Pool, PoolConfig } from "pg";
import { env } from "./env";

const config: PoolConfig = {
  connectionString: env.DATABASE_URL
};

export const pool = new Pool(config);

export const db = drizzle(pool);

export const initDB = async () => {
  try {
    await db.execute(sql`SELECT 1`);
    logger.info("✅ Database connected successfully");
  } catch (err) {
    logger.error("❌ Database connection failed", err);
    process.exit(1);
  }
};
