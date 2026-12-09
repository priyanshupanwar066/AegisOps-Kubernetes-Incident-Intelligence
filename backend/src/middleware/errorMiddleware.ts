
import { Request, Response, NextFunction } from 'express';

export const notFound = (_req: Request, res: Response, next: NextFunction) => {
  const error = new Error(`Not Found - ${_req.originalUrl}`);
  res.status(404);
  next(error);
};

export const errorHandler = (
  err: Error & { statusCode?: number },
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
};
