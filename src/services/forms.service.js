const formsRepository = require("../data/forms.repository");

async function getAllForms() {
  return formsRepository.getAllForms();
}

async function getFormById(formId) {
  if (!formId || isNaN(formId)) {
    const error = new Error("Valid form id is required");
    error.statusCode = 400;
    throw error;
  }

  const form = await formsRepository.getFormById(formId);

  if (!form) {
    const error = new Error("Form not found");
    error.statusCode = 404;
    throw error;
  }

  return form;
}

async function createForm(data) {
  const { title, description, categoryId, fields } = data;

  if (!title || title.trim() === "") {
    const error = new Error("Form title is required");
    error.statusCode = 400;
    throw error;
  }

  if (!categoryId || isNaN(Number(categoryId))) {
    const error = new Error("Valid categoryId is required");
    error.statusCode = 400;
    throw error;
  }

  if (!Array.isArray(fields) || fields.length === 0) {
    const error = new Error("At least one field is required");
    error.statusCode = 400;
    throw error;
  }

  const fieldIds = fields.map((field) => field.fieldId);

  const hasInvalidField = fields.some((field) => {
    return (
      !field.fieldId ||
      isNaN(Number(field.fieldId)) ||
      field.sortOrder === undefined ||
      field.sortOrder === null ||
      isNaN(Number(field.sortOrder))
    );
  });

  if (hasInvalidField) {
    const error = new Error("Each field must have a valid fieldId and sortOrder");
    error.statusCode = 400;
    throw error;
  }

  const uniqueFieldIds = new Set(fieldIds);

  if (uniqueFieldIds.size !== fieldIds.length) {
    const error = new Error("Duplicate fields are not allowed in the same form");
    error.statusCode = 400;
    throw error;
  }

  const cleanedForm = {
    title: title.trim(),
    description: description ? description.trim() : null,
    categoryId: Number(categoryId),
    fields: fields.map((field) => ({
      fieldId: Number(field.fieldId),
      isRequired: Boolean(field.isRequired),
      sortOrder: Number(field.sortOrder)
    }))
  };

  return formsRepository.createForm(cleanedForm);
}

module.exports = {
  getAllForms,
  getFormById,
  createForm
};