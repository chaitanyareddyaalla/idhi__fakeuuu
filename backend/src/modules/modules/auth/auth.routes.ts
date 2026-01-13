import { Router } from 'express';
import { authController } from './auth.controller';
import { authLimiter } from '../../middlewares/rateLimit.middleware';
import { validate } from '../../middlewares/validate.middleware';
import { registerSchema, loginSchema } from './auth.validation';
import { asyncHandler } from '../../utils/asyncHandler';
import { authMiddleware } from '../../middlewares/auth.middleware';

const router = Router();

/**
 * @route POST /api/v1/auth/register
 * @description Register a new user
 * @param {string} name - User name
 * @param {string} email - User email
 * @param {string} password - User password (min 6 chars)
 * @returns {object} User object with token
 */
router.post(
  '/register',
  authLimiter,
  validate(registerSchema),
  asyncHandler((req, res) => authController.register(req, res))
);

/**
 * @route POST /api/v1/auth/login
 * @description Login user
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {object} User object with token
 */
router.post(
  '/login',
  authLimiter,
  validate(loginSchema),
  asyncHandler((req, res) => authController.login(req, res))
);

/**
 * @route GET /api/v1/auth/me
 * @description Get current user profile
 * @security Bearer token
 * @returns {object} User profile
 */
router.get('/me', authMiddleware, asyncHandler((req, res) => authController.getMe(req, res)));

export default router;
