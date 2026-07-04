const express = require("express");
const router = express.Router();

const fieldLibraryController = require("../controllers/fieldLibrary.controller");

router.get("/", fieldLibraryController.getAllFields);
router.post("/", fieldLibraryController.createField);

module.exports = router;