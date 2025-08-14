import pool from "../config/db.js";

class UserProfile {
	static async findAll() {
		const [rows] = await pool.query("SELECT * FROM users inner JOIN user_profiles ON users.id = user_profiles.user_id");
		return rows;
	}

	static async findById(id) {
		const [rows] = await pool.query(
			"SELECT * FROM users inner JOIN user_profiles ON users.id = user_profiles.user_id WHERE users.id = ?",[id]
		);
		return rows[0];
	}
	static async create(profileData) {

		const [result] = await pool.query(
			"INSERT INTO user_profiles SET ?",
			profileData
		);
		return { id: result.insertId, ...profileData };
	}
}

export default UserProfile;
