const categoriesRepository = require("../data/categories.repository.js");

async function getAllCategories(req, res, next) {
  try {
    const categories = await categoriesRepository.getAllCategories();
    res.json(categories);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllCategories
};