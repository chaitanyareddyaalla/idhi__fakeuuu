import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { emergencyServiceService } from './emergency.service';
import { successResponse } from '../../utils/apiResponse';
import { logger } from '../../utils/logger';

export class EmergencyController {
  async getEmergencyByStation(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { stationId, type } = req.query;

      const services = await emergencyServiceService.getEmergencyByStation(
        stationId as string,
        type as string | undefined
      );

      res.status(200).json(successResponse(services, 'Emergency services retrieved'));
    } catch (error) {
      logger.error('Get emergency services error:', error);
      throw error;
    }
  }

  async getNearbyEmergency(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { lat, lng, radiusKm, type } = req.query;

      const services = await emergencyServiceService.getNearbyEmergency(
        parseFloat(lat as string),
        parseFloat(lng as string),
        parseInt(radiusKm as string) || 2,
        type as string | undefined
      );

      res.status(200).json(successResponse(services, 'Nearby emergency services retrieved'));
    } catch (error) {
      logger.error('Get nearby emergency services error:', error);
      throw error;
    }
  }
}

export const emergencyController = new EmergencyController();
