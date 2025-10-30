import dotenv from 'dotenv';

dotenv.config();

const databaseUrl = process.env.DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5432/saffar';

if (!databaseUrl) {
  throw new Error('Missing required environment variable DATABASE_URL');
}

export const env = {
  port: Number(process.env.PORT ?? 3000),
  databaseUrl,
  osrmBaseUrl: process.env.OSRM_BASE_URL ?? 'http://localhost:5000'
};
