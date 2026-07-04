const fieldLibraryService = require("../services/fieldLibrary.service");

async function getAllFields(req, res, next) {
  try {
    const fields = await fieldLibraryService.getAllFields();
    res.json(fields);
  } catch (err) {
    next(err);
  }
}

async function createField(req, res, next) {
  try {
    const createdField = await fieldLibraryService.createField(req.body);
    res.status(201).json(createdField);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllFields,
  createField
};