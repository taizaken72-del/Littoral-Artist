import app from "./app";
import { logger } from "./lib/logger";
import { recoverPendingSubmissions } from "./routes/submissions";

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

app.listen(port, (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }

  logger.info({ port }, "Server listening");

  // Replay any submissions that were written to disk but never confirmed in
  // the DB (e.g. server crashed mid-flight or DB was temporarily unavailable).
  recoverPendingSubmissions(logger).catch((e) => {
    logger.error({ err: e }, "Startup recovery failed");
  });
});
