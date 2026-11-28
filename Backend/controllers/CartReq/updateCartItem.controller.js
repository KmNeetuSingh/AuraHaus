const CartModel = require("../../models/cart.model");

const MAX_QUANTITY = 99;

// Sets the quantity of a cart item to an exact value (used by the +/- buttons in the basket)
const updateCartItem = async (req, res) => {
  const { userID } = req.body;
  const { productId } = req.params;
  const quantity = Number(req.body.quantity);

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
    return res
      .status(400)
      .send({ message: `Quantity must be a whole number between 1 and ${MAX_QUANTITY}.` });
  }

  try {
    const cartItem = await CartModel.findOneAndUpdate(
      { userID, productId },
      { quantity },
      { new: true }
    );

    if (!cartItem) {
      return res.status(404).send({ message: "Item not found in cart" });
    }

    res.status(200).send({ message: "Quantity updated", cartItem });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

module.exports = updateCartItem;
