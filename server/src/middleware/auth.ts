import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler';
import { verifyToken, TokenPayload } from '../utils/generateToken';
import User from '../models/User';

export const auth = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError('Not authorized to access this route', 401);
  }

  const token = authHeader.split(' ')[1];

  const payload = verifyToken(token) as TokenPayload;

  const user = await User.findById(payload.userId).select('-password');
  if (!user) {
    throw new AppError('User no longer exists', 401);
  }

  // Attach user to request object
  req.user = user;
  next();
};

