export interface IEnv {
  MONGODB_URI: string;
  PORT: number;
  NODE_ENV: 'development' | 'production' | 'test';
  JWT_SECRET: string;
  JWT_EXPIRE: string | number;
  LOG_LEVEL: 'debug' | 'info' | 'warn' | 'error';
  CORS_ORIGIN: string;
}

export const getEnv = (): IEnv => {
  return {
    MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/chennai-train-routes',
    PORT: parseInt(process.env.PORT || '5000', 10),
    NODE_ENV: (process.env.NODE_ENV || 'development') as 'development' | 'production' | 'test',
    JWT_SECRET: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production',
    JWT_EXPIRE: process.env.JWT_EXPIRE || '7d',
    LOG_LEVEL: (process.env.LOG_LEVEL || 'debug') as 'debug' | 'info' | 'warn' | 'error',
    CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:3000,http://localhost:3001',
  };
};
