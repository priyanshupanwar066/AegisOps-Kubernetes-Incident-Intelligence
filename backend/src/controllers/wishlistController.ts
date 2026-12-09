
import { Request, Response, NextFunction } from 'express';
import Wishlist from '../models/Wishlist';
import asyncHandler from '../utils/asyncHandler';

export const getWishlist = asyncHandler(async (req: Request, res: Response) => {
  const user = req.user!;
  const wishlist = await Wishlist.findOne({ user: user._id }).populate('items');
  res.json(wishlist || { items: [] });
});

export const addWishlistItem = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { product } = req.body;
  if (!product) {
    res.status(400);
    return next(new Error('Product is required'));
  }
  const user = req.user!;
  const wishlist = await Wishlist.findOneAndUpdate(
    { user: user._id },
    { $setOnInsert: { user: user._id } },
    { upsert: true, new: true }
  );
  if (!wishlist.items.some((item) => item.toString() === product)) {
    wishlist.items.push(product);
  }
  await wishlist.save();
  await wishlist.populate('items');
  res.json(wishlist);
});

export const removeWishlistItem = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const user = req.user!;
  const wishlist = await Wishlist.findOne({ user: user._id });
  if (!wishlist) {
    res.status(404);
    return next(new Error('Wishlist not found')); 
  }
  wishlist.items = wishlist.items.filter((item) => item.toString() !== req.params.id);
  await wishlist.save();
  await wishlist.populate('items');
  res.json(wishlist);
});
