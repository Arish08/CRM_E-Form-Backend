const express = require("express");
const cors = require("cors");
require("dotenv").config();

const categoriesRoutes = require("./src/routes/categories.routes");
const fieldTypesRoutes = require("./src/routes/fieldTypes.routes");
const fieldLibraryRoutes = require("./src/routes/fieldLibrary.routes");
const formsRoutes = require("./src/routes/forms.routes");

const errorHandler = require("./src/middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "E-Form Builder Backend API is running"
  });
});

app.use("/api/categories", categoriesRoutes);
app.use("/api/field-types", fieldTypesRoutes);
app.use("/api/field-library", fieldLibraryRoutes);
app.use("/api/forms", formsRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});