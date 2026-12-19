const oracledb = require('oracledb');
const environment = require('./environment');

// Return query rows as plain JavaScript objects keyed by column name
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

let pool = null;

/**
 * Initialize the Oracle Database connection pool.
 */
async function initializeDatabase() {
  if (pool) {
    return pool;
  }

  pool = await oracledb.createPool({
    user: environment.oracle.user,
    password: environment.oracle.password,
    connectString: environment.oracle.connectString,
    poolMin: environment.oracle.poolMin,
    poolMax: environment.oracle.poolMax,
    poolIncrement: environment.oracle.poolIncrement,
  });

  return pool;
}

/**
 * Acquire a connection from the Oracle Database pool.
 */
async function getConnection() {
  if (!pool) {
    await initializeDatabase();
  }
  return pool.getConnection();
}

/**
 * Gracefully close the Oracle Database connection pool.
 */
async function closeDatabase() {
  if (pool) {
    await pool.close(10);
    pool = null;
  }
}

module.exports = {
  initializeDatabase,
  getConnection,
  closeDatabase,
};
