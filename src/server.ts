import { initDB } from "config/db";
import app from "./app";
import { env } from "./config/env";
import { logger } from "./logger/app.logger";

const startServer = async () => {
  try {
    await initDB();

    app.listen(env.PORT, () => {
      logger.info(`🚀 Server running on port ${env.PORT}`);
    });
  } catch (error) {
    logger.error("❌ Failed to start server", error);
    process.exit(1);
  }
};

startServer();
