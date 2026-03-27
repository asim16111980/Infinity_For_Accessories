import { Router } from 'express';
import {
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrder,
  updateOrderStatus,
} from '../controllers/orderController';
import { validate } from '../middleware/validation';
import { auth } from '../middleware/auth';
import { admin } from '../middleware/admin';
import { orderSchema, orderStatusSchema } from '../utils/schemas/order';

const router = Router();

router.post(
  '/',
  auth,
  validate(orderSchema),
  createOrder
);

router.get(
  '/my',
  auth,
  getMyOrders
);

router.get(
  '/',
  auth,
  admin,
  getAllOrders
);

router.get(
  '/:id',
  auth,
  getOrder
);

router.put(
  '/:id/status',
  auth,
  admin,
  validate(orderStatusSchema),
  updateOrderStatus
);

export default router;
