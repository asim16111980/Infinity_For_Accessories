import { Router } from 'express';
import { register, login, getMe } from '../controllers/authController';
import { validate } from '../middleware/validation';
import { auth } from '../middleware/auth';
import { registerSchema, loginSchema } from '../utils/schemas/auth';

const router = Router();

router.post(
  '/register',
  validate(registerSchema),
  register
);

router.post(
  '/login',
  validate(loginSchema),
  login
);

router.get(
  '/me',
  auth,
  getMe
);

export default router;
