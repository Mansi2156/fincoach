/**
 * server.js
 * Starts the HTTP server and connects to the database.
 */
require('dotenv').config({ path: __dirname + '/config/.env' });

const app   = require('./app');
const pool  = require('./config/db');

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await pool.query('SELECT 1');

    console.log('✅ Database connected.');

    app.listen(PORT, () => {
      console.log(
        `🚀 FinCoach server running on http://localhost:${PORT}`
      );
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err.message);
    process.exit(1);
  }
};

start();
