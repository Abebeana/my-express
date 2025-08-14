import UserProfile from '../models/UserProfile.js';

class UserProfileService {
  static async getAllUsersProfiles() {
    return await UserProfile.findAll();
  }

  static async getUserProfileById(id) {
    const user = await UserProfile.findById(id);
    if (!user) throw new Error('User not found');
    return user;
  }

  static async createUserProfile(userData) {
    // Business logic validation
    if (!userData.email || !userData.name) {
      throw new Error('Name and email are required');
    }
    return await UserProfile.create(userData);
  }
}

export default UserProfileService;