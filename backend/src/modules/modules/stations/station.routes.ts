import { Router } from 'express';
import { stationController } from './station.controller';
import { validate } from '../../middlewares/validate.middleware';
import { searchStationSchema, stationParamsSchema, nearbyStationSchema } from './station.validation';
import { asyncHandler } from '../../utils/asyncHandler';

const router = Router();

/**
 * @route GET /api/v1/stations
 * @description Search stations with pagination
 * @query {string} search - Search term (optional)
 * @query {number} page - Page number (default: 1)
 * @query {number} limit - Items per page (default: 20)
 * @returns {object[]} List of stations
 */
router.get(
  '/',
  validate(searchStationSchema),
  asyncHandler((req, res) => stationController.searchStations(req, res))
);

/**
 * @route GET /api/v1/stations/:id
 * @description Get station by ID
 * @param {string} id - Station ID
 * @returns {object} Station details
 */
router.get(
  '/:id',
  validate(stationParamsSchema),
  asyncHandler((req, res) => stationController.getStationById(req, res))
);

/**
 * @route GET /api/v1/stations/nearby
 * @description Get nearby stations
 * @query {number} lat - Latitude (required)
 * @query {number} lng - Longitude (required)
 * @query {number} radiusKm - Search radius in km (default: 5)
 * @returns {object[]} Nearby stations
 */
router.get(
  '/nearby/search',
  validate(nearbyStationSchema),
  asyncHandler((req, res) => stationController.getNearbyStations(req, res))
);

export default router;
