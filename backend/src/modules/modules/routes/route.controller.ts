import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { routeService } from './route.service';
import { successResponse } from '../../utils/apiResponse';
import { logger } from '../../utils/logger';

export class RouteController {
  async searchRoutes(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { fromStationId, toStationId, time } = req.query;

      const routes = await routeService.searchRoutes(
        fromStationId as string,
        toStationId as string,
        time as string | undefined
      );

      res.status(200).json(successResponse(routes, 'Routes found'));
    } catch (error) {
      logger.error('Search routes error:', error);
      throw error;
    }
  }

  async getETA(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { trainNumber, fromStationId, toStationId } = req.query;

      const eta = await routeService.getETA(
        trainNumber as string,
        fromStationId as string,
        toStationId as string
      );

      res.status(200).json(successResponse(eta, 'ETA calculated'));
    } catch (error) {
      logger.error('Get ETA error:', error);
      throw error;
    }
  }
}

export const routeController = new RouteController();
