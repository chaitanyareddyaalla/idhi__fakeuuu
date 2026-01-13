import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { trainService } from './train.service';
import { successResponse } from '../../utils/apiResponse';
import { logger } from '../../utils/logger';

export class TrainController {
  async searchTrains(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { stationId, direction, type } = req.query;

      const trains = await trainService.searchTrains(
        stationId as string | undefined,
        direction as 'UP' | 'DOWN' | undefined,
        type as 'SLOW' | 'FAST' | undefined
      );

      res.status(200).json(successResponse(trains, 'Trains retrieved'));
    } catch (error) {
      logger.error('Search trains error:', error);
      throw error;
    }
  }

  async getTrainByNumber(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { trainNumber } = req.params;
      const train = await trainService.getTrainByNumber(trainNumber);

      res.status(200).json(successResponse(train, 'Train retrieved'));
    } catch (error) {
      logger.error('Get train error:', error);
      throw error;
    }
  }

  async getTrainSchedule(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { trainNumber } = req.params;
      const train = await trainService.getTrainSchedule(trainNumber);

      res.status(200).json(successResponse(train, 'Train schedule retrieved'));
    } catch (error) {
      logger.error('Get train schedule error:', error);
      throw error;
    }
  }
}

export const trainController = new TrainController();
