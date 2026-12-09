
import express from 'express';
import { protect } from '../middleware/authMiddleware';
import { getWishlist, addWishlistItem, removeWishlistItem } from '../controllers/wishlistController';

const router = express.Router();
router.use(protect);
router.get('/', getWishlist);
router.post('/', addWishlistItem);
router.delete('/:id', removeWishlistItem);
export default router;
