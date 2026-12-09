
import { Request, Response, NextFunction } from 'express';
import User from '../models/User';
import asyncHandler from '../utils/asyncHandler';

export const getUsers = asyncHandler(async (_req: Request, res: Response) => {
  const users = await User.find().select('-password -refreshToken');
  res.json(users);
});

export const updateProfile = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const user = req.user;
  const { firstName, lastName, email } = req.body;

  if (!user) {
    res.status(401);
    return next(new Error('Unauthorized'));
  }

  user.firstName = firstName || user.firstName;
  user.lastName = lastName || user.lastName;
  user.email = email || user.email;
  await user.save();

  res.json({
    id: user._id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    role: user.role,
    addresses: user.addresses,
  });
});
