
import { Request, Response, NextFunction } from 'express';
import Cart from '../models/Cart';
import asyncHandler from '../utils/asyncHandler';

export const getCart = asyncHandler(async (req: Request, res: Response) => {
  const user = req.user!;
  const cart = await Cart.findOne({ user: user._id }).populate('items.product');
  res.json(cart || { items: [] });
});

export const addCartItem = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { product, quantity } = req.body;
  if (!product || quantity < 1) {
    res.status(400);
    return next(new Error('Product and quantity are required'));
  }
  const user = req.user!;
  const cart = await Cart.findOneAndUpdate(
    { user: user._id },
    { $setOnInsert: { user: user._id } },
    { upsert: true, new: true }
  );

  const existing = cart.items.find((item) => item.product.toString() === product);
  if (existing) {
    existing.quantity = Number(existing.quantity) + Number(quantity);
  } else {
    cart.items.push({ product, quantity });
  }
  await cart.save();
  const populated = await cart.populate('items.product');
  res.json(populated);
});

export const updateCartItem = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { quantity } = req.body;
  const user = req.user!;
  const cart = await Cart.findOne({ user: user._id });
  if (!cart) {
    res.status(404);
    return next(new Error('Cart not found'));
  }
  const item = cart.items.find((item) => item._id?.toString() === req.params.itemId);
  if (!item) {
    res.status(404);
    return next(new Error('Item not found'));
  }
  item.quantity = Number(quantity) || item.quantity;
  await cart.save();
  const populated = await cart.populate('items.product');
  res.json(populated);
});

export const removeCartItem = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const user = req.user!;
  const cart = await Cart.findOne({ user: user._id });
  if (!cart) {
    res.status(404);
    return next(new Error('Cart not found'));
  }
  cart.items = cart.items.filter((item) => item._id?.toString() !== req.params.itemId);
  await cart.save();
  const populated = await cart.populate('items.product');
  res.json(populated);
});
