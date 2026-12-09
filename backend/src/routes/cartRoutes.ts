
import express from 'express';
import { protect } from '../middleware/authMiddleware';
import {
  getCart,
  addCartItem,
  updateCartItem,
  removeCartItem,
} from '../controllers/cartController';

const router = express.Router();

router.use(protect);
router.get('/', getCart);
router.post('/', addCartItem);
router.put('/:itemId', updateCartItem);
router.delete('/:itemId', removeCartItem);

export default router;
