import { expect, test } from '@fixtures';
import { PRODUCTS, SortOption } from '@src/data/saucedemo';

test.describe('Inventory', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.open(); // already logged in: storageState from tests/setup/auth.setup.ts
  });

  test('shows six products', { tag: '@smoke' }, async ({ inventoryPage }) => {
    // Web-first assertion: retries until there are 6 cards or expect.timeout runs out
    await expect(inventoryPage.cards).toHaveCount(6);
  });

  test('every product card has a name, description, price and button', async ({ inventoryPage }) => {
    for (const card of await inventoryPage.products()) {
      // Soft assertions: the test goes on and reports all broken cards at once
      await expect.soft(card.name).not.toBeEmpty();
      await expect.soft(card.description).not.toBeEmpty();
      await expect.soft(card.price).toHaveText(/^\$\d+\.\d{2}$/);
      await expect.soft(card.addToCartButton).toBeEnabled();
    }
  });

  // Data-driven sorting checks: the page order must equal the same list sorted by a comparator
  const nameSorts = [
    { option: SortOption.NameAsc, title: 'name A to Z', compare: (a: string, b: string) => a.localeCompare(b) },
    { option: SortOption.NameDesc, title: 'name Z to A', compare: (a: string, b: string) => b.localeCompare(a) },
  ];
  for (const { option, title, compare } of nameSorts) {
    test(`sorts by ${title}`, async ({ inventoryPage }) => {
      await inventoryPage.sortBy(option);
      const names = await inventoryPage.names();
      expect(names).toEqual(names.toSorted(compare));
    });
  }

  const priceSorts = [
    { option: SortOption.PriceAsc, title: 'price low to high', compare: (a: number, b: number) => a - b },
    { option: SortOption.PriceDesc, title: 'price high to low', compare: (a: number, b: number) => b - a },
  ];
  for (const { option, title, compare } of priceSorts) {
    test(`sorts by ${title}`, async ({ inventoryPage }) => {
      await inventoryPage.sortBy(option);
      const prices = await inventoryPage.prices();
      expect(prices).toEqual(prices.toSorted(compare));
    });
  }

  test('sorting by price low to high preserves cart contents', async ({ inventoryPage, cartPage }) => {
    const products = [PRODUCTS.backpack, PRODUCTS.bikeLight];

    await inventoryPage.header.expectCartCount(0);
    for (const product of products) {
      await inventoryPage.product(product.name).addToCart();
    }
    await inventoryPage.header.expectCartCount(2);

    await inventoryPage.sortBy(SortOption.PriceAsc);

    await inventoryPage.header.expectCartCount(2);
    for (const product of products) {
      const card = inventoryPage.product(product.name);
      await expect(card.removeButton).toBeVisible();
      await expect(card.removeButton).toBeEnabled();
    }

    await inventoryPage.header.openCart();
    await cartPage.expectOpened();
    await expect(cartPage.items).toHaveCount(2);
    for (const product of products) {
      await expect(cartPage.item(product.name).root).toHaveCount(1);
    }
    await expect(cartPage.itemQuantities).toHaveText(['1', '1']);
  });

  test('adding and removing products updates the cart badge', async ({ inventoryPage }) => {
    const backpack = inventoryPage.product(PRODUCTS.backpack.name);
    const bikeLight = inventoryPage.product(PRODUCTS.bikeLight.name);

    await backpack.addToCart();
    await bikeLight.addToCart();
    await inventoryPage.header.expectCartCount(2);

    await backpack.remove();
    await inventoryPage.header.expectCartCount(1);
  });

  test('product price matches test data', async ({ inventoryPage }) => {
    const card = inventoryPage.product(PRODUCTS.fleeceJacket.name);
    expect(await card.priceValue()).toBe(PRODUCTS.fleeceJacket.price);
  });

  test('user can log out', async ({ inventoryPage, loginPage }) => {
    await inventoryPage.header.logout();
    await expect(loginPage.loginButton).toBeVisible();
  });
});
