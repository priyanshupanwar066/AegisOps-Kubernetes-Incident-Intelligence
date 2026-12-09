
import { Request, Response, NextFunction } from 'express';
import Review from '../models/Review';
import Product from '../models/Product';
import asyncHandler from '../utils/asyncHandler';

export const getProductReviews = asyncHandler(async (req: Request, res: Response) => {
  const reviews = await Review.find({ product: req.params.productId }).populate('user', 'firstName lastName');
  res.json(reviews);
});

export const addReview = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { rating, comment } = req.body;
  if (!rating || !comment) {
    res.status(400);
    return next(new Error('Rating and comment are required'));
  }

  const user = req.user!;
  const existing = await Review.findOne({ product: req.params.productId, user: user._id });
  if (existing) {
    res.status(409);
    return next(new Error('You already reviewed this product'));
  }

  const review = await Review.create({
    product: req.params.productId,
    user: user._id,
    rating,
    comment,
  });

  const stats = await Review.aggregate([
    { $match: { product: review.product } },
    { $group: { _id: '$product', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  const productStats = stats[0];
  if (productStats) {
    await Product.findByIdAndUpdate(review.product, {
      rating: productStats.avgRating,
      reviewsCount: productStats.count,
    });
  }

  res.status(201).json(review);
});
