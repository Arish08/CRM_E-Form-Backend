const sql = require("mssql/msnodesqlv8");
require("dotenv").config();

const connectionString =
  `Driver={ODBC Driver 18 for SQL Server};` +
  `Server=${process.env.DB_SERVER};` +
  `Database=${process.env.DB_NAME};` +
  `Trusted_Connection=Yes;` +
  `TrustServerCertificate=Yes;`;

const dbConfig = {
  connectionString
};

let poolPromise;

function getPool() {
  if (!poolPromise) {
    console.log("Connecting with:", connectionString);
    poolPromise = sql.connect(dbConfig);
  }

  return poolPromise;
}

module.exports = {
  sql,
  getPool
};