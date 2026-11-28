const mongoose = require("mongoose");
const ProductModel = require("../../models/product.model");

const productSingleProduct = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).send({ message: "Product not found", Product: null });
  }

  try {
    const product = await ProductModel.findById(id);

    if (!product) {
      return res.status(404).send({ message: "Product not found", Product: null });
    }

    res.status(200).send({ Product: product });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

module.exports = productSingleProduct;
