import { test as base } from '@playwright/test';
import { CartPage } from '@src/pages/saucedemo/CartPage';
import { CheckoutPage } from '@src/pages/saucedemo/CheckoutPage';
import { InventoryPage } from '@src/pages/saucedemo/InventoryPage';
import { LoginPage } from '@src/pages/saucedemo/LoginPage';

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

/**
 * Tests import `test` from here instead of '@playwright/test' and just ask for what they need:
 *   test('...', async ({ inventoryPage }) => { ... })
 * A fixture is created only when a test asks for it, gets its own `page` per test
 * (so tests are isolated and parallel-safe), and everything after `use()` is teardown.
 */
export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

export { expect } from '@playwright/test';
