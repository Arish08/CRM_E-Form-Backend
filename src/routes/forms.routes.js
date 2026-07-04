const express = require("express");
const router = express.Router();

const formsController = require("../controllers/forms.controller");

router.get("/", formsController.getAllForms);
router.get("/:id", formsController.getFormById);
router.post("/", formsController.createForm);

module.exports = router;