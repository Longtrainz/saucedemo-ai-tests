import { expect, test } from '@fixtures';
import { buildCustomer } from '@src/data/factories';
import { PRODUCTS } from '@src/data/saucedemo';

test.describe('Checkout', () => {
  test('user buys two products', { tag: '@smoke' }, async ({ inventoryPage, cartPage, checkoutPage }) => {
    const products = [PRODUCTS.backpack, PRODUCTS.bikeLight];

    // test.step groups actions in the report; it is the same thing @step does for page object methods
    await test.step('Add products to the cart', async () => {
      await inventoryPage.open();
      for (const product of products) {
        await inventoryPage.product(product.name).addToCart();
      }
      await inventoryPage.header.openCart();
    });

    await test.step('Cart contains exactly these products', async () => {
      await cartPage.expectOpened();
      await expect(cartPage.itemNames).toHaveText(products.map((p) => p.name));
    });

    await test.step('Pay', async () => {
      await cartPage.checkout();
      await checkoutPage.fillCustomer(buildCustomer());
      const expectedTotal = products.reduce((sum, p) => sum + p.price, 0);
      expect(await checkoutPage.itemTotalValue()).toBeCloseTo(expectedTotal, 2); // floats: 29.99 + 9.99
      await checkoutPage.finish();
      await checkoutPage.expectComplete();
    });

    await inventoryPage.header.expectCartCount(0);
  });

  const requiredFields = [
    { name: 'first name', overrides: { firstName: '' }, errorMessage: 'Error: First Name is required' },
    { name: 'last name', overrides: { lastName: '' }, errorMessage: 'Error: Last Name is required' },
    { name: 'postal code', overrides: { postalCode: '' }, errorMessage: 'Error: Postal Code is required' },
  ];

  for (const { name, overrides, errorMessage } of requiredFields) {
    test(`${name} is required`, async ({ page, inventoryPage, cartPage, checkoutPage }) => {
      await inventoryPage.open();
      await inventoryPage.product(PRODUCTS.boltTShirt.name).addToCart();
      await inventoryPage.header.openCart();
      await cartPage.checkout();

      await checkoutPage.fillCustomer(buildCustomer(overrides));

      await expect(checkoutPage.error).toHaveText(errorMessage);
      await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    });
  }
});
