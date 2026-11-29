const mongoose = require("mongoose");
require("dotenv").config();

// Without this, the server still starts but every query waits 10s and fails with
// "Operation `users.findOne()` buffering timed out after 10000ms".
if (!process.env.MONGO_URL) {
  throw new Error(
    "MONGO_URL is not set. Copy Backend/.env.example to Backend/.env and add your MongoDB connection string."
  );
}

// dbName instead of appending "sephora" to the URL, so URLs with or without a
// trailing slash, and Atlas URLs ending in ?retryWrites=..., all work.
const connection = mongoose.connect(process.env.MONGO_URL, { dbName: "sephora" });

module.exports = connection;
