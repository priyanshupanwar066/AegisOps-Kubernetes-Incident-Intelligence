
import { Request, Response } from 'express';
import Order from '../models/Order';
import Product from '../models/Product';
import User from '../models/User';
import asyncHandler from '../utils/asyncHandler';

export const getAdminOverview = asyncHandler(async (_req: Request, res: Response) => {
  const totalOrders = await Order.countDocuments();
  const totalCustomers = await User.countDocuments({ role: 'customer' });
  const totalProducts = await Product.countDocuments();
  const salesData = await Order.aggregate([
    { $group: { _id: null, totalSales: { $sum: '$totalPrice' } } },
  ]);

  res.json({
    totalOrders,
    totalCustomers,
    totalProducts,
    totalSales: salesData[0]?.totalSales || 0,
  });
});
