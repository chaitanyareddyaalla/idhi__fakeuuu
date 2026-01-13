import { getEnv } from '../config/env';

const env = getEnv();

interface LogMessage {
  level: string;
  message: string;
  timestamp: string;
  data?: any;
}

const formatLog = (level: string, message: string, data?: any): LogMessage => ({
  level,
  message,
  timestamp: new Date().toISOString(),
  ...(data && { data }),
});

const isLogLevel = (current: string, target: string): boolean => {
  const levels = ['debug', 'info', 'warn', 'error'];
  return levels.indexOf(current) >= levels.indexOf(target);
};

export const logger = {
  debug: (message: string, data?: any) => {
    if (isLogLevel(env.LOG_LEVEL, 'debug')) {
      console.log(JSON.stringify(formatLog('DEBUG', message, data)));
    }
  },
  info: (message: string, data?: any) => {
    if (isLogLevel(env.LOG_LEVEL, 'info')) {
      console.log(JSON.stringify(formatLog('INFO', message, data)));
    }
  },
  warn: (message: string, data?: any) => {
    if (isLogLevel(env.LOG_LEVEL, 'warn')) {
      console.warn(JSON.stringify(formatLog('WARN', message, data)));
    }
  },
  error: (message: string, data?: any) => {
    if (isLogLevel(env.LOG_LEVEL, 'error')) {
      console.error(JSON.stringify(formatLog('ERROR', message, data)));
    }
  },
};
