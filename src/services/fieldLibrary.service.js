const fieldLibraryRepository = require("../data/fieldLibrary.repository");

async function getAllFields() {
  return fieldLibraryRepository.getAllFields();
}

async function createField(data) {
  const { label, fieldTypeId } = data;

  if (!label || label.trim() === "") {
    const error = new Error("Field label is required");
    error.statusCode = 400;
    throw error;
  }

  if (!fieldTypeId || isNaN(Number(fieldTypeId))) {
    const error = new Error("Valid fieldTypeId is required");
    error.statusCode = 400;
    throw error;
  }

  return fieldLibraryRepository.createField({
    label: label.trim(),
    fieldTypeId: Number(fieldTypeId)
  });
}

module.exports = {
  getAllFields,
  createField
};