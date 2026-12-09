
import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { createAccessToken, createRefreshToken } from '../utils/generateToken';
import asyncHandler from '../utils/asyncHandler';

export const registerUser = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { firstName, lastName, email, password } = req.body;

  if (!firstName || !lastName || !email || !password) {
    res.status(400);
    return next(new Error('All fields are required'));
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(409);
    return next(new Error('Email already registered'));
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ firstName, lastName, email, password: hashedPassword });

  const accessToken = createAccessToken({ id: user._id, role: user.role });
  const refreshToken = createRefreshToken({ id: user._id, role: user.role });
  user.refreshToken = refreshToken;
  await user.save();

  res.status(201).json({
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
    },
    accessToken,
    refreshToken,
  });
});

export const loginUser = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    return next(new Error('Email and password are required'));
  }

  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    res.status(401);
    return next(new Error('Invalid credentials'));
  }

  const accessToken = createAccessToken({ id: user._id, role: user.role });
  const refreshToken = createRefreshToken({ id: user._id, role: user.role });
  user.refreshToken = refreshToken;
  await user.save();

  res.json({
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
    },
    accessToken,
    refreshToken,
  });
});

export const refreshToken = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    res.status(401);
    return next(new Error('Refresh token missing'));
  }

  const secret = process.env.JWT_SECRET || 'cartix_secret_key';
  try {
    const decoded = jwt.verify(refreshToken, secret) as { id: string; role: string };
    const user = await User.findById(decoded.id);
    if (!user || user.refreshToken !== refreshToken) {
      res.status(401);
      return next(new Error('Invalid refresh token'));
    }

    const newAccessToken = createAccessToken({ id: user._id, role: user.role });
    const newRefreshToken = createRefreshToken({ id: user._id, role: user.role });
    user.refreshToken = newRefreshToken;
    await user.save();

    res.json({ accessToken: newAccessToken, refreshToken: newRefreshToken });
  } catch (error) {
    res.status(401);
    next(new Error('Refresh token invalid or expired'));
  }
});

export const logoutUser = asyncHandler(async (req: Request, res: Response) => {
  const { refreshToken } = req.body;
  if (refreshToken) {
    const user = await User.findOne({ refreshToken });
    if (user) {
      user.refreshToken = undefined;
      await user.save();
    }
  }
  res.json({ message: 'Logged out successfully' });
});

export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  const user = req.user!;
  res.json({
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      addresses: user.addresses,
    },
  });
});

export const forgotPassword = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { email } = req.body;
  if (!email) {
    res.status(400);
    return next(new Error('Email is required'));
  }
  const user = await User.findOne({ email });
  if (!user) {
    res.status(404);
    return next(new Error('User not found'));
  }
  const resetToken = crypto.randomBytes(20).toString('hex');
  user.resetToken = resetToken;
  user.resetTokenExpiry = new Date(Date.now() + 1000 * 60 * 30);
  await user.save();

  res.json({ message: 'Password reset token created', resetToken });
});

export const resetPassword = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { token, password } = req.body;
  if (!token || !password) {
    res.status(400);
    return next(new Error('Token and new password are required'));
  }

  const user = await User.findOne({ resetToken: token, resetTokenExpiry: { $gt: new Date() } });
  if (!user) {
    res.status(400);
    return next(new Error('Invalid or expired reset token'));
  }

  user.password = await bcrypt.hash(password, 10);
  user.resetToken = undefined;
  user.resetTokenExpiry = undefined;
  await user.save();

  res.json({ message: 'Password changed successfully' });
});
