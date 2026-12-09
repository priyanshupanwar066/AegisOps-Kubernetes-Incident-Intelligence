
import { Request, Response } from 'express';
import Product from '../models/Product';
import Category from '../models/Category';
import asyncHandler from '../utils/asyncHandler';

const getFilterQuery = async (req: Request) => {
  const { search, category, brand, minPrice, maxPrice, rating } = req.query;
  const filter: any = {};
  if (search) {
    filter.title = { $regex: String(search), $options: 'i' };
  }
  if (category) {
    const cat = await Category.findOne({ slug: String(category).toLowerCase() });
    if (cat) filter.category = cat._id;
  }
  if (brand) {
    filter.brand = { $regex: String(brand), $options: 'i' };
  }
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  if (rating) {
    filter.rating = { $gte: Number(rating) };
  }
  return filter;
};

export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 12;
  const sort = String(req.query.sort || 'createdAt');

  const filter = await getFilterQuery(req);
  const count = await Product.countDocuments(filter);
  const products = await Product.find(filter)
    .populate('category')
    .sort(sort === 'priceAsc' ? { price: 1 } : sort === 'priceDesc' ? { price: -1 } : { createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({ products, page, pages: Math.ceil(count / limit), total: count });
});

export const getProductById = asyncHandler(async (req: Request, res: Response, next) => {
  const product = await Product.findById(req.params.id).populate('category');
  if (!product) {
    res.status(404);
    return next(new Error('Product not found'));
  }
  res.json(product);
});

export const getHighlights = asyncHandler(async (_req, res) => {
  const products = await Product.find().sort({ rating: -1 }).limit(8).populate('category');
  res.json(products);
});

export const getBestSellers = asyncHandler(async (_req, res) => {
  const products = await Product.find().sort({ reviewsCount: -1 }).limit(8).populate('category');
  res.json(products);
});

export const getTrending = asyncHandler(async (_req, res) => {
  const products = await Product.find().sort({ stock: -1, rating: -1 }).limit(8).populate('category');
  res.json(products);
});
