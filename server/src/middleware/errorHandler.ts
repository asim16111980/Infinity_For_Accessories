import { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
  statusCode: number;
  isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const errorHandler = (err: unknown, req: Request, res: Response, _next: NextFunction) => {
  console.error('Error:', err);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  // Check if it's a Mongoose error by checking for the 'name' property
  if (err instanceof Error) {
    // Mongoose validation error
    if (err.name === 'ValidationError') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mongooseErr = err as any;
      const validationErrors = Object.values(mongooseErr.errors || {})
        .filter((val): val is { message: string } => val != null && typeof val === 'object' && 'message' in val)
        .map((val) => val.message);
      return res.status(400).json({
        message: 'Validation Error',
        errors: validationErrors,
      });
    }

    // Mongoose duplicate key error
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if ((err as any).code === 11000) {
      return res.status(400).json({
        message: 'Duplicate field value entered',
      });
    }

    // JWT errors
    if (err.name === 'JsonWebTokenError') {
      return res.status(401).json({
        message: 'Invalid token',
      });
    }

    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({
        message: 'Token expired',
      });
    }
  }

  // Default server error
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const statusCode = err && typeof err === 'object' && 'statusCode' in err ? (err as any).statusCode : 500;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const message = err && typeof err === 'object' && 'message' in err ? (err as any).message : 'Internal Server Error';

  return res.status(statusCode).json({
    message,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ...(process.env.NODE_ENV === 'development' && err && typeof err === 'object' && 'stack' in err ? { stack: (err as any).stack } : {}),
  });
};

export { errorHandler };
