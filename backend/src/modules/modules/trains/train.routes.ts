import { Router } from 'express';
import { trainController } from './train.controller';
import { validate } from '../../middlewares/validate.middleware';
import { trainNumberParamsSchema, searchTrainSchema } from './train.validation';
import { asyncHandler } from '../../utils/asyncHandler';

const router = Router();

/**
 * @route GET /api/v1/trains
 * @description Search trains with optional filters
 * @query {string} stationId - Filter by station (optional)
 * @query {string} direction - Filter by direction UP/DOWN (optional)
 * @query {string} type - Filter by type SLOW/FAST (optional)
 * @returns {object[]} List of trains
 */
router.get(
  '/',
  validate(searchTrainSchema),
  asyncHandler((req, res) => trainController.searchTrains(req, res))
);

/**
 * @route GET /api/v1/trains/:trainNumber
 * @description Get train details by number
 * @param {string} trainNumber - Train number
 * @returns {object} Train details with schedule
 */
router.get(
  '/:trainNumber',
  validate(trainNumberParamsSchema),
  asyncHandler((req, res) => trainController.getTrainByNumber(req, res))
);

/**
 * @route GET /api/v1/trains/:trainNumber/schedule
 * @description Get train schedule details
 * @param {string} trainNumber - Train number
 * @returns {object} Train schedule with all stops
 */
router.get(
  '/:trainNumber/schedule',
  validate(trainNumberParamsSchema),
  asyncHandler((req, res) => trainController.getTrainSchedule(req, res))
);

export default router;
