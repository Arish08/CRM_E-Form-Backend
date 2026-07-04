const { getPool } = require("../config/db");

async function getAllCategories() {
  const pool = await getPool();

  const result = await pool.request().query(`
    SELECT
      CategoryID AS categoryId,
      CategoryName AS categoryName
    FROM FormCategories
    ORDER BY CategoryID
  `);

  return result.recordset;
}

module.exports = {
  getAllCategories
};