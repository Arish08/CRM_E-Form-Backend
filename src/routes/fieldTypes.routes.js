const express = require("express");
const router = express.Router();

const fieldTypesController = require("../controllers/fieldTypes.controller");

router.get("/", fieldTypesController.getAllFieldTypes);

module.exports = router;