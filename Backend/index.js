const cors = require('cors')
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const PORT = process.env.PORT || 5000;
const connection = require("./config/db");
const userRouter = require("./routes/user.routes");
const productRouter = require("./routes/product.routes");
const cartRouter = require('./routes/cart.routes');

const server = express();

server.use(cors())
server.use(express.json());
server.use("/user", userRouter);
server.use("/product", productRouter);
server.use('/cart', cartRouter)

server.get("/health", (_, res) => {
  const db = mongoose.connection.readyState === 1 ? "connected" : "not connected";
  res.status(200).send(`Health check done, Server is Running. Database: ${db}.`);
});

server.listen(PORT, async () => {
  try {
    await connection;
    console.log("Server is Running and DB is Connected.");
  } catch (error) {
    console.error(
      `MongoDB connection FAILED: ${error.message}\n` +
        "Every database request will time out until this is fixed. Check MONGO_URL in Backend/.env."
    );
  }
});
