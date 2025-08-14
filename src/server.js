import app from './app.js';
import pool from './config/db.js';

const PORT = process.env.PORT || 3000;

// Test DB connection
try {
  const connection = await pool.getConnection();
  console.log('MySQL connected...');
  connection.release();
} catch (err) {
  console.error('Database connection failed:', err);
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});