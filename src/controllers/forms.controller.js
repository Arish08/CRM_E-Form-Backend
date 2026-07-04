const formsService = require("../services/forms.service");

async function getAllForms(req, res, next) {
  try {
    const forms = await formsService.getAllForms();
    res.json(forms);
  } catch (err) {
    next(err);
  }
}

async function getFormById(req, res, next) {
  try {
    const formId = Number(req.params.id);
    const form = await formsService.getFormById(formId);
    res.json(form);
  } catch (err) {
    next(err);
  }
}

async function createForm(req, res, next) {
  try {
    const createdForm = await formsService.createForm(req.body);
    res.status(201).json(createdForm);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllForms,
  getFormById,
  createForm
};