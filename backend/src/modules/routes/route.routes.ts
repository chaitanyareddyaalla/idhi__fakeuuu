import { Router } from 'express';
import { routeController } from './route.controller';
import { validate } from '../../middlewares/validate.middleware';
import { routeSearchSchema, etaSchema } from './route.validation';
import { asyncHandler } from '../../utils/asyncHandler';
import { searchLimiter } from '../../middlewares/rateLimit.middleware';

const router = Router();

/**
 * @route GET /api/v1/routes/search
 * @description Search routes between two stations
 * @query {string} fromStationId - Source station ID (required)
 * @query {string} toStationId - Destination station ID (required)
 * @query {string} time - Search time in HHMM format (optional)
 * @returns {object[]} Array of route options with details
 */
router.get(
  '/search',
  searchLimiter,
  validate(routeSearchSchema),
  asyncHandler((req, res) => routeController.searchRoutes(req, res))
);

/**
 * @route GET /api/v1/routes/eta
 * @description Calculate ETA for a specific train journey
 * @query {string} trainNumber - Train number (required)
 * @query {string} fromStationId - Source station ID (required)
 * @query {string} toStationId - Destination station ID (required)
 * @returns {object} ETA prediction with confidence score
 */
router.get(
  '/eta',
  validate(etaSchema),
  asyncHandler((req, res) => routeController.getETA(req, res))
);

export default router;
