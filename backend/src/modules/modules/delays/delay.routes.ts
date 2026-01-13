import { Router } from 'express';
import { delayController } from './delay.controller';
import { validate } from '../../middlewares/validate.middleware';
import { reportDelaySchema, recentDelaysSchema } from './delay.validation';
import { asyncHandler } from '../../utils/asyncHandler';
import { optionalAuthMiddleware } from '../../middlewares/auth.middleware';

const router = Router();

/**
 * @route POST /api/v1/delays/report
 * @description Report a train delay
 * @param {string} trainNumber - Train number (required)
 * @param {string} stationId - Station ID (required)
 * @param {number} delayMinutes - Delay in minutes (required)
 * @param {string} reason - Reason for delay (required)
 * @security Bearer token (optional)
 * @returns {object} Delay report created
 */
router.post(
  '/report',
  optionalAuthMiddleware,
  validate(reportDelaySchema),
  asyncHandler((req, res) => delayController.reportDelay(req, res))
);

/**
 * @route GET /api/v1/delays/recent
 * @description Get recent delay reports
 * @query {string} trainNumber - Filter by train number (optional)
 * @query {number} limit - Number of results (default: 10)
 * @returns {object[]} Recent delay reports
 */
router.get(
  '/recent',
  validate(recentDelaysSchema),
  asyncHandler((req, res) => delayController.getRecentDelays(req, res))
);

export default router;
