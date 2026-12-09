
import { Request, Response, NextFunction } from 'express';
import Coupon from '../models/Coupon';
import asyncHandler from '../utils/asyncHandler';

export const getCoupons = asyncHandler(async (_req: Request, res: Response) => {
  const coupons = await Coupon.find({ active: true, expiresAt: { $gt: new Date() } });
  res.json(coupons);
});

export const createCoupon = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { code, discount, expiresAt } = req.body;
  if (!code || !discount || !expiresAt) {
    res.status(400);
    return next(new Error('Code, discount, and expires date are required'));
  }
  const coupon = await Coupon.create({ code, discount, expiresAt, active: true });
  res.status(201).json(coupon);
});
