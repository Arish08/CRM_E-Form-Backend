const { sql, getPool } = require("../config/db");

async function getAllFields() {
  const pool = await getPool();

  const result = await pool.request().query(`
    SELECT
      fl.FieldID AS fieldId,
      fl.Label AS label,
      fl.FieldTypeID AS fieldTypeId,
      ft.TypeName AS typeName
    FROM FieldLibrary fl
    INNER JOIN FieldTypes ft
      ON fl.FieldTypeID = ft.FieldTypeID
    ORDER BY fl.FieldID
  `);

  return result.recordset;
}

async function createField({ label, fieldTypeId }) {
  const pool = await getPool();

  const result = await pool.request()
    .input("label", sql.NVarChar(150), label)
    .input("fieldTypeId", sql.Int, fieldTypeId)
    .query(`
      INSERT INTO FieldLibrary (Label, FieldTypeID)
      OUTPUT
        INSERTED.FieldID AS fieldId,
        INSERTED.Label AS label,
        INSERTED.FieldTypeID AS fieldTypeId
      VALUES (@label, @fieldTypeId)
    `);

  return result.recordset[0];
}

module.exports = {
  getAllFields,
  createField
};