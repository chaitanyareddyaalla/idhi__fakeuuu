import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { userService } from './user.service';
import { successResponse, errorResponse } from '../../utils/apiResponse';
import { logger } from '../../utils/logger';

export class UserController {
  async updatePreferences(req: AuthRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json(errorResponse('Unauthorized'));
        return;
      }

      const { defaultStation, frequentStations } = req.body;

      const user = await userService.updatePreferences(
        req.user.id,
        defaultStation,
        frequentStations
      );

      res.status(200).json(
        successResponse(
          {
            id: user._id,
            preferences: user.preferences,
          },
          'Preferences updated'
        )
      );
    } catch (error) {
      logger.error('Update preferences error:', error);
      throw error;
    }
  }

  async saveRoute(req: AuthRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json(errorResponse('Unauthorized'));
        return;
      }

      const { trainScheduleId } = req.body;

      const user = await userService.saveRoute(req.user.id, trainScheduleId);

      res.status(200).json(
        successResponse(
          {
            id: user._id,
            savedRoutes: user.savedRoutes,
          },
          'Route saved'
        )
      );
    } catch (error) {
      logger.error('Save route error:', error);
      throw error;
    }
  }

  async getSavedRoutes(req: AuthRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json(errorResponse('Unauthorized'));
        return;
      }

      const user = await userService.getSavedRoutes(req.user.id);

      res.status(200).json(
        successResponse(user.savedRoutes, 'Saved routes retrieved')
      );
    } catch (error) {
      logger.error('Get saved routes error:', error);
      throw error;
    }
  }
}

export const userController = new UserController();
