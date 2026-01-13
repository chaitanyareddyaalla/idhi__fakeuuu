import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { delayService } from './delay.service';
import { successResponse } from '../../utils/apiResponse';
import { logger } from '../../utils/logger';

export class DelayController {
  async reportDelay(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { trainNumber, stationId, delayMinutes, reason } = req.body;

      const delay = await delayService.reportDelay(
        trainNumber,
        stationId,
        delayMinutes,
        reason,
        req.user?.id
      );

      res.status(201).json(successResponse(delay, 'Delay reported successfully'));
    } catch (error) {
      logger.error('Report delay error:', error);
      throw error;
    }
  }

  async getRecentDelays(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { trainNumber, limit } = req.query;

      const delays = await delayService.getRecentDelays(
        trainNumber as string | undefined,
        parseInt(limit as string) || 10
      );

      res.status(200).json(successResponse(delays, 'Recent delays retrieved'));
    } catch (error) {
      logger.error('Get recent delays error:', error);
      throw error;
    }
  }
}

export const delayController = new DelayController();
