const ProductModel = require("../../models/product.model");

const productCategories = async (_, res) => {
  try {
    // distinct() flattens array fields, so tags come back as a de-duplicated list of strings
    // (previously whole tag arrays were pushed into a Set, which never de-duplicated them)
    const [categories, tags] = await Promise.all([
      ProductModel.distinct("category"),
      ProductModel.distinct("tags"),
    ]);

    res.status(200).send({ categories: categories.sort(), tags });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

module.exports = productCategories;
