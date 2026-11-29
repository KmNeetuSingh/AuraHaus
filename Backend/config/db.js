const mongoose = require("mongoose");
require("dotenv").config();

// Without this, the server still starts but every query waits 10s and fails with
// "Operation `users.findOne()` buffering timed out after 10000ms".
if (!process.env.MONGO_URL) {
  throw new Error(
    "MONGO_URL is not set. Copy Backend/.env.example to Backend/.env and add your MongoDB connection string."
  );
}

const RETRY_DELAY_MS = 10000;

// Shared with /health so the cause of a failure is visible without opening the server logs
const dbState = { lastError: null, attempts: 0, startedAt: new Date() };

const hint = (error) => {
  const text = `${error.name} ${error.message}`;
  if (/<[^>]*>/.test(process.env.MONGO_URL))
    return "MONGO_URL still contains a placeholder such as <password> or <cluster>: replace it with your real value from MongoDB Atlas";
  if (/bad auth|authentication failed/i.test(text))
    return "authentication failed: check the username and password in MONGO_URL";
  // The address itself doesn't exist: typo, placeholder, or a deleted cluster
  if (/querySrv (ENOTFOUND|EBADNAME|ENODATA)|getaddrinfo ENOTFOUND/i.test(text))
    return "database host not found: the cluster address in MONGO_URL does not exist (typo, or the cluster was deleted)";
  // The address may be fine, but this server's DNS lookup failed
  if (/querySrv|EAI_AGAIN|ESERVFAIL|ETIMEOUT/i.test(text))
    return "DNS lookup for the cluster failed on this server: use Atlas's standard connection string (starts with mongodb://, not mongodb+srv://)";
  if (/MongoParseError|MongoAPIError|Invalid scheme|Invalid connection string|URI/i.test(text))
    return "MONGO_URL is not a valid MongoDB connection string";
  if (/whitelist|IP address|ServerSelection|timed out|ECONNREFUSED|ECONNRESET/i.test(text))
    return "cannot reach the database: in MongoDB Atlas, allow access from 0.0.0.0/0 under Network Access and make sure the cluster is not paused";
  return "connection failed: see the server logs for details";
};

// Turn a driver error into a short hint that is safe to show publicly (no username,
// password or hostname), plus the error code. The full error goes to the server logs.
const describeError = (error) => {
  const code = (`${error.message}`.match(/\b(E[A-Z_]{3,})\b/) || [])[1];
  return code ? `${hint(error)} [${code}]` : hint(error);
};

// Keep retrying instead of giving up after the first failure. Before, one failed attempt at
// startup (Atlas paused, IP not allowed yet, a network blip) left the server disconnected
// until the next redeploy. Now it reconnects on its own once the problem is fixed.
const connectDB = async () => {
  for (;;) {
    dbState.attempts += 1;
    try {
      // dbName instead of appending "sephora" to the URL, so URLs with or without a
      // trailing slash, and Atlas URLs ending in ?retryWrites=..., all work.
      await mongoose.connect(process.env.MONGO_URL, {
        dbName: "sephora",
        serverSelectionTimeoutMS: 10000,
      });
      dbState.lastError = null;
      console.log("MongoDB connected.");
      return;
    } catch (error) {
      dbState.lastError = describeError(error);
      console.error(
        `MongoDB connection failed (attempt ${dbState.attempts}): ${error.message}\n` +
          `  -> ${dbState.lastError}. Retrying in ${RETRY_DELAY_MS / 1000}s.`
      );
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    }
  }
};

module.exports = { connectDB, dbState };
