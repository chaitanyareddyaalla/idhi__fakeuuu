import { Request, Response, NextFunction } from 'express';
import { errorResponse } from '../utils/apiResponse';
import { logger } from '../utils/logger';
import { ZodError } from 'zod';

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const errorMiddleware = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  logger.error('Error caught:', error);

  if (error instanceof AppError) {
    res.status(error.statusCode).json(errorResponse(error.message));
    return;
  }

  if (error instanceof ZodError) {
    const fieldErrors: Record<string, string[]> = {};
    error.issues.forEach((issue) => {
      const path = issue.path.join('.');
      if (!fieldErrors[path]) {
        fieldErrors[path] = [];
      }
      fieldErrors[path].push(issue.message);
    });
    res.status(400).json(errorResponse('Validation error', fieldErrors));
    return;
  }

  if (error instanceof SyntaxError) {
    res.status(400).json(errorResponse('Invalid JSON'));
    return;
  }

  res.status(500).json(errorResponse('Internal server error'));
};
