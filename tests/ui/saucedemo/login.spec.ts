import { expect, test } from '@fixtures';
import { USERS } from '@src/data/saucedemo';

// The project starts every test logged in (storageState); these tests need a clean browser
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('standard user logs in', { tag: '@smoke' }, async ({ loginPage, inventoryPage }) => {
    await loginPage.login(USERS.standard);
    await inventoryPage.expectOpened();
    await expect(inventoryPage.header.cartLink).toBeVisible();
  });

  test('locked out user sees an error', async ({ loginPage, page }) => {
    await loginPage.login(USERS.lockedOut);
    await loginPage.expectError('Sorry, this user has been locked out.');
    await expect(page).not.toHaveURL(/inventory/);
  });

  // Data-driven test: a plain array + for loop (TestNG @DataProvider / JUnit @ParameterizedTest).
  // Test titles must be unique, so the case name goes into the title.
  const invalidLogins = [
    { name: 'empty username', username: '', password: 'secret_sauce', error: 'Username is required' },
    { name: 'empty password', username: 'standard_user', password: '', error: 'Password is required' },
    {
      name: 'wrong password',
      username: 'standard_user',
      password: 'wrong',
      error: 'Username and password do not match any user in this service',
    },
  ];

  for (const { name, username, password, error } of invalidLogins) {
    test(`shows an error for ${name}`, async ({ loginPage }) => {
      await loginPage.login({ username, password });
      await loginPage.expectError(error);
    });
  }
});
