import { Router } from 'express';
import { emergencyController } from './emergency.controller';
import { validate } from '../../middlewares/validate.middleware';
import { emergencyByStationSchema, nearbyEmergencySchema } from './emergency.validation';
import { asyncHandler } from '../../utils/asyncHandler';

const router = Router();

/**
 * @route GET /api/v1/emergency
 * @description Get emergency services near a station
 * @query {string} stationId - Station ID (required)
 * @query {string} type - Filter by type hospital/police/helpdesk (optional)
 * @returns {object[]} List of emergency services
 */
router.get(
  '/',
  validate(emergencyByStationSchema),
  asyncHandler((req, res) => emergencyController.getEmergencyByStation(req, res))
);

/**
 * @route GET /api/v1/emergency/nearby
 * @description Get nearby emergency services
 * @query {number} lat - Latitude (required)
 * @query {number} lng - Longitude (required)
 * @query {number} radiusKm - Search radius in km (default: 2)
 * @query {string} type - Filter by type (optional)
 * @returns {object[]} List of nearby emergency services
 */
router.get(
  '/nearby/search',
  validate(nearbyEmergencySchema),
  asyncHandler((req, res) => emergencyController.getNearbyEmergency(req, res))
);

export default router;
