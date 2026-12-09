
import { Request, Response } from 'express';
import Notification from '../models/Notification';
import asyncHandler from '../utils/asyncHandler';

export const getNotifications = asyncHandler(async (req: Request, res: Response) => {
  const user = req.user!;
  const notifications = await Notification.find({ user: user._id }).sort({ createdAt: -1 });
  res.json(notifications);
});
