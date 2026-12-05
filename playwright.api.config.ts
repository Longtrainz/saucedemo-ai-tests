import { defineConfig } from '@playwright/test';
import { shopApiEnv } from './src/config/shopApiEnv';

export default defineConfig({
  testDir: './tests/api',
  use: { baseURL: shopApiEnv.SHOP_API_URL },
  reporter: 'list',
});
