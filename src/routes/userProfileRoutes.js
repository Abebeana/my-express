import { Router } from 'express';
import UserProfileController from '../controllers/userProfileController.js';

const router = Router();

router.get('/', UserProfileController.getAllUserProfiles);
router.get('/:id', UserProfileController.getUserProfileById);
router.post('/', UserProfileController.createUserProfile);

export default router;
