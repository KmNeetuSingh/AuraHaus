const ProductModel = require("../../models/product.model");

// User input goes into a RegExp, so escape it: searching for "(" used to crash the query
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const productGet = async (req, res) => {
  const search = req.query.search?.trim();
  const category = req.query.category?.trim();

  let query = {};

  if (search) {
    const pattern = { $regex: escapeRegex(search), $options: "i" };
    query.$or = [
      { tags: pattern },
      { category: pattern },
      { title: pattern },
      { description: pattern },
    ];
  }

  if (category) {
    query.category = category;
  }

  try {
    const products = await ProductModel.find(query);

    res.status(200).send({
      totalProducts: products.length,
      data: products,
    });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

module.exports = productGet;
