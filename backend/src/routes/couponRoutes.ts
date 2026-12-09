
import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware';
import { getCoupons, createCoupon } from '../controllers/couponController';

const router = express.Router();
router.get('/', getCoupons);
router.post('/', protect, authorize(['admin']), createCoupon);
export default router;
