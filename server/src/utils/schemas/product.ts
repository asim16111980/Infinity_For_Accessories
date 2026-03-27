import { z } from 'zod';

export const productSchema = z.object({
  nameAr: z.string().min(1, 'Arabic name is required'),
  nameEn: z.string().optional(),
  descriptionAr: z.string().min(1, 'Arabic description is required'),
  descriptionEn: z.string().optional(),
  price: z.number().min(0, 'Price cannot be negative'),
  discount: z.number().min(0).max(100).optional().default(0),
  stock: z.number().int().min(0, 'Stock cannot be negative'),
  images: z.array(z.string()).min(1, 'At least one image is required'),
  category: z.enum(['necklaces', 'bracelets', 'rings', 'earrings', 'bags', 'scarves']),
  rating: z.number().min(0).max(5).optional().default(0),
  numReviews: z.number().int().min(0).optional().default(0),
});

export const productQuerySchema = z.object({
  category: z.string().optional(),
  featured: z.string().optional(),
  page: z.string().optional().transform((val) => Number(val)),
  limit: z.string().optional().transform((val) => Number(val)),
  sort: z.string().optional(),
});
