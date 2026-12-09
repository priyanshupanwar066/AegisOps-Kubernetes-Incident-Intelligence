
import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware';
import {
  createOrder,
  getOrders,
  getOrderById,
  getAdminOrders,
} from '../controllers/orderController';

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/', protect, getOrders);
router.get('/:id', protect, getOrderById);
router.get('/admin/overview', protect, authorize(['admin']), getAdminOrders);

export default router;
