const mongoose = require("mongoose");

const WAIT_WHILE_CONNECTING_MS = 8000;

// When the database is down, answer straight away with a clear message. Before, each
// request waited 10s and the user saw
// "Operation `users.findOne()` buffering timed out after 10000ms".
const requireDb = async (req, res, next) => {
  const conn = mongoose.connection;
  if (conn.readyState === 1) return next(); // connected

  // Still connecting (e.g. right after a cold start): give it a few seconds
  if (conn.readyState === 2) {
    const connected = await Promise.race([
      conn.asPromise().then(() => true, () => false),
      new Promise((resolve) => setTimeout(() => resolve(false), WAIT_WHILE_CONNECTING_MS)),
    ]);
    if (connected) return next();
  }

  res.status(503).send({
    message: "We're having trouble connecting to our store right now. Please try again in a minute.",
  });
};

module.exports = requireDb;
