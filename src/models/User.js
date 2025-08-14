import pool from '../config/db.js';

class User {
  static async findAll() {
    const [rows] = await pool.query('SELECT * FROM users');
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(userData) {
    const [result] = await pool.query('INSERT INTO users SET ?', userData);
    return { id: result.insertId, ...userData };
  }
}

export default User;