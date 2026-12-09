
import { Request, Response, NextFunction } from 'express';
import Order from '../models/Order';
import Cart from '../models/Cart';
import asyncHandler from '../utils/asyncHandler';

export const createOrder = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { orderItems, shippingAddress, paymentMethod, itemsPrice, shippingPrice, taxPrice, totalPrice } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    return next(new Error('Cart is empty'));
  }

  const user = req.user!;
  const order = await Order.create({
    user: user._id,
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
  });

  await Cart.findOneAndDelete({ user: user._id });
  res.status(201).json(order);
});

export const getOrders = asyncHandler(async (req: Request, res: Response) => {
  const user = req.user!;
  const orders = await Order.find({ user: user._id }).populate('orderItems.product');
  res.json(orders);
});

export const getOrderById = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const order = await Order.findById(req.params.id).populate('orderItems.product');
  if (!order) {
    res.status(404);
    return next(new Error('Order not found'));
  }
  const user = req.user!;
  if (order.user.toString() !== user._id.toString() && user.role !== 'admin') {
    res.status(403);
    return next(new Error('Forbidden'));
  }
  res.json(order);
});

export const getAdminOrders = asyncHandler(async (_req: Request, res: Response) => {
  const orders = await Order.find().populate('user');
  const totalSales = orders.reduce((sum, order) => sum + order.totalPrice, 0);
  res.json({ count: orders.length, totalSales, latestOrders: orders.slice(-10).reverse() });
});
