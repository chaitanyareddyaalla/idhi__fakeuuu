import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { placeService } from './place.service';
import { successResponse } from '../../utils/apiResponse';
import { logger } from '../../utils/logger';

export class PlaceController {
  async getPlacesByStation(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { stationId, category } = req.query;

      const places = await placeService.getPlacesByStation(
        stationId as string,
        category as string | undefined
      );

      res.status(200).json(successResponse(places, 'Places retrieved'));
    } catch (error) {
      logger.error('Get places by station error:', error);
      throw error;
    }
  }

  async getNearbyPlaces(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { lat, lng, radiusKm, category } = req.query;

      const places = await placeService.getNearbyPlaces(
        parseFloat(lat as string),
        parseFloat(lng as string),
        parseInt(radiusKm as string) || 2,
        category as string | undefined
      );

      res.status(200).json(successResponse(places, 'Nearby places retrieved'));
    } catch (error) {
      logger.error('Get nearby places error:', error);
      throw error;
    }
  }
}

export const placeController = new PlaceController();
