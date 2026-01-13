import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { stationService } from './station.service';
import { successResponse } from '../../utils/apiResponse';
import { logger } from '../../utils/logger';

export class StationController {
  async searchStations(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { search, page, limit } = req.query;

      const result = await stationService.searchStations(
        search as string | undefined,
        parseInt(page as string) || 1,
        parseInt(limit as string) || 20
      );

      res.status(200).json(
        successResponse(result.stations, 'Stations retrieved', {
          page: result.page,
          limit: parseInt(limit as string) || 20,
          total: result.total,
          pages: result.pages,
        })
      );
    } catch (error) {
      logger.error('Search stations error:', error);
      throw error;
    }
  }

  async getStationById(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const station = await stationService.getStationById(id);

      res.status(200).json(successResponse(station, 'Station retrieved'));
    } catch (error) {
      logger.error('Get station error:', error);
      throw error;
    }
  }

  async getNearbyStations(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { lat, lng, radiusKm } = req.query;

      const stations = await stationService.getNearbyStations(
        parseFloat(lat as string),
        parseFloat(lng as string),
        parseInt(radiusKm as string) || 5
      );

      res.status(200).json(successResponse(stations, 'Nearby stations retrieved'));
    } catch (error) {
      logger.error('Get nearby stations error:', error);
      throw error;
    }
  }
}

export const stationController = new StationController();
