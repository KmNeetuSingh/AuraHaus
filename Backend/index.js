const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const PORT = process.env.PORT || 5000;
const { connectDB, dbState } = require("./config/db");
const requireDb = require("./middlewares/db.middleware");
const userRouter = require("./routes/user.routes");
const productRouter = require("./routes/product.routes");
const cartRouter = require("./routes/cart.routes");

const server = express();

server.use(cors());
server.use(express.json());

// Every API route needs the database
server.use(["/user", "/product", "/cart"], requireDb);
server.use("/user", userRouter);
server.use("/product", productRouter);
server.use("/cart", cartRouter);

server.get("/health", (_, res) => {
  const connected = mongoose.connection.readyState === 1;
  const db = connected
    ? "connected"
    : `not connected (${dbState.lastError || "connecting..."}), ${dbState.attempts} attempt(s)`;
  // The start time shows whether the host restarted and picked up a changed MONGO_URL
  const minutes = Math.round((Date.now() - dbState.startedAt) / 60000);
  res
    .status(200)
    .send(
      `Health check done, Server is Running. Database: ${db}. ` +
        `Server started ${minutes} min ago (${dbState.startedAt.toISOString()}).`
    );
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
  connectDB();
});
