const fieldTypesRepository = require("../data/fieldTypes.repository");

async function getAllFieldTypes(req, res, next) {
  try {
    const fieldTypes = await fieldTypesRepository.getAllFieldTypes();
    res.json(fieldTypes);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllFieldTypes
};