const { getPool } = require("../config/db");

async function getAllFieldTypes() {
  const pool = await getPool();

  const result = await pool.request().query(`
    SELECT
      FieldTypeID AS fieldTypeId,
      TypeName AS typeName
    FROM FieldTypes
    ORDER BY FieldTypeID
  `);

  return result.recordset;
}

module.exports = {
  getAllFieldTypes
};