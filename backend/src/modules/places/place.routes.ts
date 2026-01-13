import { Router } from 'express';
import { placeController } from './place.controller';
import { validate } from '../../middlewares/validate.middleware';
import { placesByStationSchema, nearbyPlacesSchema } from './place.validation';
import { asyncHandler } from '../../utils/asyncHandler';

const router = Router();

/**
 * @route GET /api/v1/places
 * @description Get famous places near a station
 * @query {string} stationId - Station ID (required)
 * @query {string} category - Filter by category (optional)
 * @returns {object[]} List of places
 */
router.get(
  '/',
  validate(placesByStationSchema),
  asyncHandler((req, res) => placeController.getPlacesByStation(req, res))
);

/**
 * @route GET /api/v1/places/nearby
 * @description Get nearby famous places
 * @query {number} lat - Latitude (required)
 * @query {number} lng - Longitude (required)
 * @query {number} radiusKm - Search radius in km (default: 2)
 * @query {string} category - Filter by category (optional)
 * @returns {object[]} List of nearby places
 */
router.get(
  '/nearby/search',
  validate(nearbyPlacesSchema),
  asyncHandler((req, res) => placeController.getNearbyPlaces(req, res))
);

export default router;
