import UserProfileService from "../services/userProfileService.js";

class UserProfileController {
  static async getAllUserProfiles(req, res, next) {
    try {
      const profiles = await UserProfileService.getAllUsersProfiles();
      res.json(profiles);
    } catch (error) {
      next(error);
    }
  }

  static async getUserProfileById(req, res, next) {
    try {
      const profile = await UserProfileService.getUserProfileById(req.params.id);
      res.json(profile);
    } catch (error) {
      next(error);
    }
  }

  static async createUserProfile(req, res, next) {
    try {
      const newProfile = await UserProfileService.createUserProfile(req.body);
      res.status(201).json(newProfile);
    } catch (error) {
      next(error);
    }
  }
}

export default UserProfileController;
