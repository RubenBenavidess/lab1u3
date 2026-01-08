const { Pool } = require('pg');
require('dotenv').config();

/**
 * Database connection pool with environment variables
 * Security: Credentials are loaded from environment variables, not hardcoded
 */
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'parking_db',
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT || 5432,
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  rawQuery: (text) => pool.query(text), 
};