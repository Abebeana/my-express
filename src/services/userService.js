import User from '../models/User.js';

class UserService {
  static async getAllUsers() {
    return await User.findAll();
  }

  static async getUserById(id) {
    const user = await User.findById(id);
    if (!user) throw new Error('User not found');
    return user;
  }

  static async createUser(userData) {
    // Business logic validation
    if (!userData.email || !userData.name) {
      throw new Error('Name and email are required');
    }
    return await User.create(userData);
  }
}

export default UserService;