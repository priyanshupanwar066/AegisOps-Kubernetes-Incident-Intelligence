
import express from 'express';
import { protect } from '../middleware/authMiddleware';
import { getProductReviews, addReview } from '../controllers/reviewController';

const router = express.Router();
router.get('/product/:productId', getProductReviews);
router.post('/:productId', protect, addReview);
export default router;
