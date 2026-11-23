import { test as setup } from '@fixtures';
import { env, SAUCEDEMO_AUTH_FILE } from '@src/config/env';

// Runs once before the `saucedemo` project (see `dependencies` in playwright.config.ts).
// Logs in through the UI and saves cookies + localStorage to a file; every saucedemo test
// then starts with this state and skips the login form.
// For a real app it is faster to log in via API and save the cookies the same way.
setup('log in to saucedemo', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.login({ username: env.SAUCEDEMO_USER, password: env.SAUCEDEMO_PASSWORD });
  await inventoryPage.expectOpened();
  await page.context().storageState({ path: SAUCEDEMO_AUTH_FILE });
});
