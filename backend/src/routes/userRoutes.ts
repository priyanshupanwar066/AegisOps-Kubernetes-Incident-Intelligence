
import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware';
import { getUsers, updateProfile } from '../controllers/userController';

const router = express.Router();

router.get('/', protect, authorize(['admin']), getUsers);
router.put('/profile', protect, updateProfile);

export default router;
