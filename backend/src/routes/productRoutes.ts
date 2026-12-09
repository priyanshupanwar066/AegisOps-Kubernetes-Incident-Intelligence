
import express from 'express';
import {
  getProducts,
  getProductById,
  getHighlights,
  getBestSellers,
  getTrending,
} from '../controllers/productController';

const router = express.Router();

router.get('/', getProducts);
router.get('/highlights', getHighlights);
router.get('/best-sellers', getBestSellers);
router.get('/trending', getTrending);
router.get('/:id', getProductById);

export default router;
