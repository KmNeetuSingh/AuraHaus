const express = require("express");
const userAuth = require("../middlewares/auth.middleware");
const addToCart = require("../controllers/CartReq/addToCart.controller");
const getCartItems = require("../controllers/CartReq/getCartItems.controllers");
const updateCartItem = require("../controllers/CartReq/updateCartItem.controller");
const removeFromCart = require("../controllers/CartReq/removeFromCart.controller");
const cartRouter = express.Router();

cartRouter.get("/", userAuth, getCartItems);
cartRouter.post("/add/:productId", userAuth, addToCart);
cartRouter.patch("/update/:productId", userAuth, updateCartItem);
cartRouter.delete("/remove/:productId", userAuth, removeFromCart);

module.exports = cartRouter;
