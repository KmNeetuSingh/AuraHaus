const CartModel = require("../../models/cart.model");

const removeFromCart = async (req, res) => {
  const { productId } = req.params;
  const userID = req.body.userID; // set by the auth middleware

  try {
    const cartItem = await CartModel.findOneAndDelete({ productId, userID });

    if (!cartItem) {
      return res.status(404).send({ message: "Item not found in cart" });
    }

    res.status(200).send({ message: "Item removed from cart." });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

module.exports = removeFromCart;
