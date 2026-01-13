import { Request, Response, NextFunction } from 'express';
import { logger } from './logger';

export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch((error) => {
      logger.error('Async handler error:', error);
      next(error);
    });
  };
};
