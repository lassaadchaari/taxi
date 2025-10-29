import 'dotenv/config';

const REQUIRED_VARS = ['DATABASE_URL', 'JWT_SECRET'];
const DEFAULT_DATABASE_URL = 'postgres://postgres:postgres@localhost:5432/saffar_taxi';

let cachedEnv;

export function loadEnv() {
  if (cachedEnv) {
    return cachedEnv;
  }

  const env = {
    NODE_ENV: process.env.NODE_ENV ?? 'development',
    PORT: process.env.PORT,
    DATABASE_URL: process.env.DATABASE_URL ?? DEFAULT_DATABASE_URL,
    JWT_SECRET: process.env.JWT_SECRET,
    REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
    CORS_ORIGIN: process.env.CORS_ORIGIN,
  };

  const missing = REQUIRED_VARS.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    // eslint-disable-next-line no-console
    console.warn(
      `⚠️  Missing environment variables (${missing.join(', ')}). Using defaults where possible. ` +
        'Update your .env file before deploying.',
    );
  }

  cachedEnv = env;
  return env;
}
