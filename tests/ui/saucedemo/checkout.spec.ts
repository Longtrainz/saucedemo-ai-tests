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

  test('cancelling the first checkout step preserves the cart', async ({
    page,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    const products = [PRODUCTS.backpack, PRODUCTS.bikeLight];

    await inventoryPage.open();
    await inventoryPage.header.expectCartCount(0);
    for (const product of products) {
      await inventoryPage.product(product.name).addToCart();
    }
    await inventoryPage.header.openCart();
    await cartPage.expectOpened();
    await expect(cartPage.items).toHaveCount(2);
    for (const product of products) {
      await expect(cartPage.item(product.name).root).toHaveCount(1);
    }
    await expect(cartPage.itemQuantities).toHaveText(['1', '1']);
    await inventoryPage.header.expectCartCount(2);

    await cartPage.checkout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutPage.firstName).toBeVisible();
    await expect(checkoutPage.lastName).toBeVisible();
    await expect(checkoutPage.postalCode).toBeVisible();
    await expect(checkoutPage.continueButton).toBeVisible();

    await checkoutPage.cancel();

    await expect(page).toHaveURL(/\/cart\.html$/);
    await cartPage.expectOpened();
    await expect(cartPage.items).toHaveCount(2);
    for (const product of products) {
      await expect(cartPage.item(product.name).root).toHaveCount(1);
    }
    await expect(cartPage.itemQuantities).toHaveText(['1', '1']);
    await inventoryPage.header.expectCartCount(2);
  });

  test('user continues checkout after correcting an empty first name', async ({
    page,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    const customer = buildCustomer();

    await inventoryPage.open();
    await inventoryPage.product(PRODUCTS.backpack.name).addToCart();
    await inventoryPage.header.openCart();
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemNames).toHaveText([PRODUCTS.backpack.name]);
    await expect(cartPage.itemQuantities).toHaveText(['1']);
    await cartPage.checkout();

    await checkoutPage.fillCustomer({ ...customer, firstName: '' });

    await expect(checkoutPage.error).toBeVisible();
    await expect(checkoutPage.error).toHaveText('Error: First Name is required');
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);

    await checkoutPage.firstName.fill(customer.firstName);
    await checkoutPage.continueButton.click();

    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkoutPage.error).toBeHidden();
    await expect(checkoutPage.items).toHaveCount(1);
    await expect(checkoutPage.itemNames).toHaveText([PRODUCTS.backpack.name]);
    await expect(checkoutPage.itemQuantities).toHaveText(['1']);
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
