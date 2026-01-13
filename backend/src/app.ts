import express, { Express, Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

import { getEnv } from './config/env';
import { apiLimiter } from './middlewares/rateLimit.middleware';
import { errorMiddleware } from './middlewares/error.middleware';
import { logger } from './utils/logger';

// Import routes
import authRoutes from './modules/auth/auth.routes';
import stationRoutes from './modules/stations/station.routes';
import trainRoutes from './modules/trains/train.routes';
import routeRoutes from './modules/routes/route.routes';
import delayRoutes from './modules/delays/delay.routes';
import placeRoutes from './modules/places/place.routes';
import emergencyRoutes from './modules/emergency/emergency.routes';
import userRoutes from './modules/users/user.routes';

const env = getEnv();
const app: Express = express();

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Chennai Local Train Routes API',
      version: '1.0.0',
      description:
        'Backend API for Chennai Local Train Routes app with route search, delay reporting, and emergency services',
      contact: {
        name: 'API Support',
      },
    },
    servers: [
      {
        url: `http://localhost:${env.PORT}/api/v1`,
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./src/modules/**/*.routes.ts'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Middleware
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN.split(',') }));
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(apiLimiter);

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Swagger docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/stations', stationRoutes);
app.use('/api/v1/trains', trainRoutes);
app.use('/api/v1/routes', routeRoutes);
app.use('/api/v1/delays', delayRoutes);
app.use('/api/v1/places', placeRoutes);
app.use('/api/v1/emergency', emergencyRoutes);
app.use('/api/v1/users', userRoutes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Error handling middleware
app.use(errorMiddleware);

export default app;
