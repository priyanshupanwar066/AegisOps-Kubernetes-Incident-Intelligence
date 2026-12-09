
import { Request, Response } from 'express';
import Category from '../models/Category';
import asyncHandler from '../utils/asyncHandler';

export const getCategories = asyncHandler(async (_req: Request, res: Response) => {
  const categories = await Category.find().sort({ name: 1 });
  res.json(categories);
});
