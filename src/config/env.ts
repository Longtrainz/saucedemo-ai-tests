import { existsSync } from 'node:fs';
import { z } from 'zod';

// Node 20.12+ reads .env files itself, so the dotenv package is not needed
if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

// Every setting has a default, so the project runs without a .env file.
// A typo in a value (e.g. SAUCEDEMO_URL=htps://...) fails at startup with a readable zod error,
// not somewhere in the middle of a test.
const EnvSchema = z.object({
  SAUCEDEMO_URL: z.url().default('https://www.saucedemo.com'),
  SAUCEDEMO_USER: z.string().min(1).default('standard_user'),
  SAUCEDEMO_PASSWORD: z.string().min(1).default('secret_sauce'),
  CI: z.stringbool().default(false),
});

export const env = EnvSchema.parse(process.env);

// Logged-in saucedemo session saved by tests/setup/auth.setup.ts and reused by every saucedemo test
export const SAUCEDEMO_AUTH_FILE = '.auth/saucedemo-user.json';
