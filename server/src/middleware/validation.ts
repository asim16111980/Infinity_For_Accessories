import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

export const validate =
  (schema: z.ZodSchema) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      // For POST/PUT requests, validate body
      if (req.method === 'POST' || req.method === 'PUT') {
        schema.parse(req.body);
      }
      // For GET requests, validate query
      if (req.method === 'GET' && req.query) {
        schema.parse(req.query);
      }
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const messages = error.errors.map((err) => `${err.path.join('.')}: ${err.message}`);
        return res.status(400).json({
          message: 'Validation Error',
          errors: messages,
        });
      }
      next(error);
    }
  };
