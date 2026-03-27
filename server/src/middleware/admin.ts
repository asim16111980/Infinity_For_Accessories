import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler';

export const admin = (req: Request, res: Response, next: NextFunction) => {
  const user = req.user;

  if (user?.role !== 'admin') {
    throw new AppError('Not authorized to access this route', 403);
  }

  next();
};
