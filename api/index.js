// api/index.js
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }, // Supabase requires SSL
});

module.exports = async function handler(req, res) {
  try {
    const result = await pool.query('SELECT * FROM members;'); // Replace 'members' with your actual table name
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Database error:', error);   // Logs full error on Vercel
    res.status(500).json({ error: error.message || 'Internal Server Error' }); // Returns error message in response
  }
};
