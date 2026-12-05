import { existsSync } from 'node:fs';
import { z } from 'zod';

if (existsSync('.env')) process.loadEnvFile('.env');

const ShopApiEnvSchema = z.object({
  SHOP_API_URL: z.url().default('http://localhost:3001'),
  SHOP_DB_HOST: z.string().min(1).default('127.0.0.1'),
  SHOP_DB_PORT: z.coerce.number().int().positive().default(5433),
  SHOP_DB_USER: z.string().min(1).default('shopuser'),
  SHOP_DB_PASSWORD: z.string().min(1).optional(),
  SHOP_DB_NAME: z.string().min(1).default('shopdb'),
});

export const shopApiEnv = ShopApiEnvSchema.parse(process.env);
