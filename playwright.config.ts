import { defineConfig, devices } from '@playwright/test';
import { env, SAUCEDEMO_AUTH_FILE } from './src/config/env';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: env.CI, // a forgotten test.only fails the CI run instead of silently skipping everything else
  retries: env.CI ? 1 : 0,
  workers: env.CI ? 2 : undefined, // undefined = half of the CPU cores
  timeout: 60_000, // whole test, including fixtures
  expect: { timeout: 10_000 }, // how long web-first assertions (toBeVisible, toHaveText...) retry

  reporter: env.CI ? [['list'], ['github'], ['html', { open: 'never' }]] : [['list'], ['html', { open: 'on-failure' }]],

  // Shared defaults for authentication setup and SauceDemo tests
  use: {
    actionTimeout: 10_000, // click, fill...
    navigationTimeout: 30_000, // goto, waitForURL
    trace: 'retain-on-failure', // open with: npx playwright show-trace <zip> or from the HTML report
    screenshot: 'only-on-failure',
  },

  projects: [
    // Logs in once and saves cookies to SAUCEDEMO_AUTH_FILE (see tests/setup/auth.setup.ts)
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
      use: { baseURL: env.SAUCEDEMO_URL, testIdAttribute: 'data-test' },
    },
    {
      name: 'saucedemo',
      testDir: './tests/ui/saucedemo',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        baseURL: env.SAUCEDEMO_URL,
        testIdAttribute: 'data-test', // getByTestId('x') looks for [data-test="x"]
        storageState: SAUCEDEMO_AUTH_FILE, // every test starts already logged in
      },
    },
  ],
});
