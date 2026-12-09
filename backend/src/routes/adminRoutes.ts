
import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware';
import { getAdminOverview } from '../controllers/adminController';

const router = express.Router();
router.get('/overview', protect, authorize(['admin']), getAdminOverview);
export default router;
