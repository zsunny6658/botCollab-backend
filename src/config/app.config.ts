import { Configuration } from './configuration';

export default (env: NodeJS.ProcessEnv): Configuration => ({
  NEST_APP_PORT: parseInt(env.NEST_APP_PORT) || 3000,
  NEST_APP_HOST: env.NEST_APP_HOST || '0.0.0.0',

  // Database
  DATABASE_HOST: env.DATABASE_HOST || 'localhost',
  DATABASE_PORT: parseInt(env.DATABASE_PORT) || 5432,
  DATABASE_USERNAME: env.DATABASE_USERNAME || 'postgres',
  DATABASE_PASSWORD: env.DATABASE_PASSWORD || '',
  DATABASE_NAME: env.DATABASE_NAME || 'botcollab',
  DATABASE_SYNCHRONIZE: env.DATABASE_SYNCHRONIZE === 'true',

  // Redis
  REDIS_HOST: env.REDIS_HOST || 'localhost',
  REDIS_PORT: parseInt(env.REDIS_PORT) || 6379,
  REDIS_PASSWORD: env.REDIS_PASSWORD || '',
  REDIS_DB: parseInt(env.REDIS_DB) || 0,

  // JWT
  JWT_SECRET: env.JWT_SECRET || 'your-secret-key-change-in-production',
  JWT_EXPIRES_IN: env.JWT_EXPIRES_IN || '7d',

  // Swagger
  SWAGGER_ENABLED: env.SWAGGER_ENABLED === 'true',
  SWAGGER_TITLE: env.SWAGGER_TITLE || 'BotClab Backend API',
  SWAGGER_DESCRIPTION: env.SWAGGER_DESCRIPTION || 'API documentation for BotClab backend service',
  SWAGGER_VERSION: env.SWAGGER_VERSION || '1.0',
});
