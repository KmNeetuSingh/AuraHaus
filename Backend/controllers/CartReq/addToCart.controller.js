const mongoose = require("mongoose");
const CartModel = require("../../models/cart.model");
const ProductModel = require("../../models/product.model");

const addToCart = async (req, res) => {
  const { userID } = req.body;
  const { productId } = req.params;
  const quantity = Number(req.body.quantity ?? 1);

  if (!Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).send({ message: "Quantity must be a whole number of at least 1." });
  }

  if (!mongoose.isValidObjectId(productId)) {
    return res.status(404).send({ message: "Product not found" });
  }

  try {
    const productExists = await ProductModel.exists({ _id: productId });
    if (!productExists) {
      return res.status(404).send({ message: "Product not found" });
    }

    const existingCartItem = await CartModel.findOne({ userID, productId });

    if (existingCartItem) {
      existingCartItem.quantity += quantity;
      await existingCartItem.save();
      return res.status(200).send({ message: "Item Quantity Added", cartItem: existingCartItem });
    }

    const newCartItem = new CartModel({ userID, productId, quantity });
    await newCartItem.save();

    res.status(201).send({ message: "Item added to Cart", newCartItem });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

module.exports = addToCart;
