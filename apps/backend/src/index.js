const mongoose = require("mongoose");
const app = require("./app");
const config = require("./config/config");
const logger = require("./config/logger");
const { scheduleConsultationJobs } = require("./jobs/consultationCron");

let server;

async function init() {
  if (
    config.mongoose.url.includes("127.0.0.1:27017") ||
    config.mongoose.url.includes("localhost:27017")
  ) {
    try {
      const { startDb } = require("../scripts/start-db");
      await startDb();
    } catch (err) {
      logger.warn(`Could not start embedded MongoDB: ${err.message}`);
    }
  }

  await mongoose.connect(config.mongoose.url, config.mongoose.options);
  logger.info("Connected to MongoDB");
  server = app.listen(config.port, () => {
    logger.info(`Listening to port ${config.port}`);
  });

  scheduleConsultationJobs();
}

const exitHandler = () => {
  if (server) {
    server.close(() => {
      logger.info("Server closed");
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
};

const unexpectedErrorHandler = (error) => {
  logger.error(error);
  exitHandler();
};

init().catch(unexpectedErrorHandler);

process.on("uncaughtException", unexpectedErrorHandler);
process.on("unhandledRejection", unexpectedErrorHandler);

process.on("SIGTERM", () => {
  logger.info("SIGTERM received");
  if (server) {
    server.close();
  }
});
