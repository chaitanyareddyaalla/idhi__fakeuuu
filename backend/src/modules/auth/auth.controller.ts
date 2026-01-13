import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { authService } from './auth.service';
import { successResponse, errorResponse } from '../../utils/apiResponse';
import { logger } from '../../utils/logger';

export class AuthController {
  async register(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { name, email, password } = req.body;
      const user = await authService.register(name, email, password);

      res.status(201).json(
        successResponse(
          {
            id: user._id,
            name: user.name,
            email: user.email,
          },
          'Registration successful'
        )
      );
    } catch (error) {
      logger.error('Register error:', error);
      throw error;
    }
  }

  async login(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;
      const { user, token } = await authService.login(email, password);

      res.status(200).json(
        successResponse(
          {
            id: user._id,
            name: user.name,
            email: user.email,
            token,
          },
          'Login successful'
        )
      );
    } catch (error) {
      logger.error('Login error:', error);
      throw error;
    }
  }

  async getMe(req: AuthRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json(errorResponse('Unauthorized'));
        return;
      }

      const user = await authService.getProfile(req.user.id);

      res.status(200).json(
        successResponse(
          {
            id: user._id,
            name: user.name,
            email: user.email,
            preferences: user.preferences,
            savedRoutes: user.savedRoutes,
          },
          'Profile retrieved'
        )
      );
    } catch (error) {
      logger.error('Get profile error:', error);
      throw error;
    }
  }
}

export const authController = new AuthController();
