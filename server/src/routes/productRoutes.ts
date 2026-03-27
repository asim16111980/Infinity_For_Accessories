import { Router } from 'express';
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getFeaturedProducts,
} from '../controllers/productController';
import { validate } from '../middleware/validation';
import { auth } from '../middleware/auth';
import { admin } from '../middleware/admin';
import { productSchema, productQuerySchema } from '../utils/schemas/product';

const router = Router();

// Public routes
router.get(
  '/',
  validate(productQuerySchema),
  getProducts
);

router.get(
  '/featured',
  getFeaturedProducts
);

router.get(
  '/:id',
  getProduct
);

// Admin routes
router.post(
  '/',
  auth,
  admin,
  validate(productSchema),
  createProduct
);

router.put(
  '/:id',
  auth,
  admin,
  validate(productSchema),
  updateProduct
);

router.delete(
  '/:id',
  auth,
  admin,
  deleteProduct
);

export default router;
