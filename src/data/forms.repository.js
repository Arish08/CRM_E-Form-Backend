const { sql, getPool } = require("../config/db");

async function getAllForms() {
  const pool = await getPool();

  const result = await pool.request().query(`
    SELECT
      f.FormID AS formId,
      f.Title AS title,
      f.Description AS description,
      f.CategoryID AS categoryId,
      fc.CategoryName AS categoryName,
      f.Status AS status,
      f.CreatedAt AS createdAt,
      f.UpdatedAt AS updatedAt
    FROM Forms f
    INNER JOIN FormCategories fc
      ON f.CategoryID = fc.CategoryID
    ORDER BY f.CreatedAt DESC
  `);

  return result.recordset;
}

async function getFormById(formId) {
  const pool = await getPool();

  const formResult = await pool.request()
    .input("formId", sql.Int, formId)
    .query(`
      SELECT
        f.FormID AS formId,
        f.Title AS title,
        f.Description AS description,
        f.CategoryID AS categoryId,
        fc.CategoryName AS categoryName,
        f.Status AS status,
        f.CreatedAt AS createdAt,
        f.UpdatedAt AS updatedAt
      FROM Forms f
      INNER JOIN FormCategories fc
        ON f.CategoryID = fc.CategoryID
      WHERE f.FormID = @formId
    `);

  if (formResult.recordset.length === 0) {
    return null;
  }

  const form = formResult.recordset[0];

  const fieldsResult = await pool.request()
    .input("formId", sql.Int, formId)
    .query(`
      SELECT
        ff.FormFieldID AS formFieldId,
        ff.FieldID AS fieldId,
        fl.Label AS label,
        fl.FieldTypeID AS fieldTypeId,
        ft.TypeName AS typeName,
        ff.IsRequired AS isRequired,
        ff.SortOrder AS sortOrder
      FROM FormFields ff
      INNER JOIN FieldLibrary fl
        ON ff.FieldID = fl.FieldID
      INNER JOIN FieldTypes ft
        ON fl.FieldTypeID = ft.FieldTypeID
      WHERE ff.FormID = @formId
      ORDER BY ff.SortOrder
    `);

  form.fields = fieldsResult.recordset.map((field) => ({
    ...field,
    isRequired: Boolean(field.isRequired)
  }));

  return form;
}

async function createForm({ title, description, categoryId, fields }) {
  const pool = await getPool();
  const transaction = new sql.Transaction(pool);

  try {
    await transaction.begin();

    const formRequest = new sql.Request(transaction);

    const formResult = await formRequest
      .input("title", sql.NVarChar(200), title)
      .input("description", sql.NVarChar(500), description)
      .input("categoryId", sql.Int, categoryId)
      .query(`
        INSERT INTO Forms (Title, Description, CategoryID)
        OUTPUT
          INSERTED.FormID AS formId,
          INSERTED.Status AS status,
          INSERTED.CreatedAt AS createdAt
        VALUES (@title, @description, @categoryId)
      `);

    const createdForm = formResult.recordset[0];
    const formId = createdForm.formId;

    for (const field of fields) {
      const fieldRequest = new sql.Request(transaction);

      await fieldRequest
        .input("formId", sql.Int, formId)
        .input("fieldId", sql.Int, field.fieldId)
        .input("isRequired", sql.Bit, field.isRequired)
        .input("sortOrder", sql.Int, field.sortOrder)
        .query(`
          INSERT INTO FormFields (FormID, FieldID, IsRequired, SortOrder)
          VALUES (@formId, @fieldId, @isRequired, @sortOrder)
        `);
    }

    await transaction.commit();

    return createdForm;
  } catch (err) {
    await transaction.rollback();
    throw err;
  }
}

module.exports = {
  getAllForms,
  getFormById,
  createForm
};