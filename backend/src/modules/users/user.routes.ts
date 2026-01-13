import { Router } from 'express';
import { userController } from './user.controller';
import { authMiddleware } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validate.middleware';
import { updatePreferencesSchema, saveRouteSchema } from './user.validation';
import { asyncHandler } from '../../utils/asyncHandler';

const router = Router();

/**
 * @route PATCH /api/v1/users/preferences
 * @description Update user preferences
 * @security Bearer token
 * @param {string} defaultStation - Default station ID (optional)
 * @param {string[]} frequentStations - Array of frequent station IDs (optional)
 * @returns {object} Updated user preferences
 */
router.patch(
  '/preferences',
  authMiddleware,
  validate(updatePreferencesSchema),
  asyncHandler((req, res) => userController.updatePreferences(req, res))
);

/**
 * @route POST /api/v1/users/save-route
 * @description Save a train route to user's saved routes
 * @security Bearer token
 * @param {string} trainScheduleId - Train schedule ID to save
 * @returns {object} Updated saved routes
 */
router.post(
  '/save-route',
  authMiddleware,
  validate(saveRouteSchema),
  asyncHandler((req, res) => userController.saveRoute(req, res))
);

/**
 * @route GET /api/v1/users/saved-routes
 * @description Get user's saved routes
 * @security Bearer token
 * @returns {object[]} List of saved routes
 */
router.get(
  '/saved-routes',
  authMiddleware,
  asyncHandler((req, res) => userController.getSavedRoutes(req, res))
);

export default router;
