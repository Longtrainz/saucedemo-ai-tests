import { expect, test } from '@fixtures';
import { PRODUCTS } from '@src/data/saucedemo';

test.describe('Cart', () => {
  test('cart contents persist after reload', async ({ page, inventoryPage, cartPage }) => {
    const products = [PRODUCTS.backpack, PRODUCTS.bikeLight];

    await inventoryPage.open();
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

    await page.reload();

    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.items).toHaveCount(2);
    for (const product of products) {
      await expect(cartPage.item(product.name).root).toHaveCount(1);
    }
    await expect(cartPage.itemQuantities).toHaveText(['1', '1']);
    await inventoryPage.header.expectCartCount(2);

    await cartPage.continueShopping();
    await inventoryPage.expectOpened();
    for (const product of products) {
      const card = inventoryPage.product(product.name);
      await expect(card.removeButton).toBeVisible();
      await expect(card.removeButton).toBeEnabled();
    }
  });

  test('removing the last cart item leaves an empty cart and updates the inventory', async ({
    page,
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.open();
    const backpack = inventoryPage.product(PRODUCTS.backpack.name);

    await backpack.addToCart();
    await inventoryPage.header.openCart();
    await cartPage.expectOpened();
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemNames).toHaveText([PRODUCTS.backpack.name]);
    await inventoryPage.header.expectCartCount(1);

    await cartPage.item(PRODUCTS.backpack.name).remove();

    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.items).toHaveCount(0);
    await inventoryPage.header.expectCartCount(0);
    await expect(inventoryPage.header.cartLink).toBeVisible();

    await cartPage.continueShopping();
    await inventoryPage.expectOpened();
    await expect(backpack.addToCartButton).toBeVisible();
    await expect(backpack.addToCartButton).toBeEnabled();
    await inventoryPage.header.expectCartCount(0);
  });

  test('removing a cart item updates the inventory', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.open();
    const backpack = inventoryPage.product(PRODUCTS.backpack.name);
    const bikeLight = inventoryPage.product(PRODUCTS.bikeLight.name);

    await backpack.addToCart();
    await bikeLight.addToCart();
    await inventoryPage.header.openCart();
    await cartPage.expectOpened();
    await expect(cartPage.itemNames).toHaveText([PRODUCTS.backpack.name, PRODUCTS.bikeLight.name]);

    await cartPage.item(PRODUCTS.backpack.name).remove();
    await expect(cartPage.itemNames).toHaveText([PRODUCTS.bikeLight.name]);
    await inventoryPage.header.expectCartCount(1);

    await cartPage.continueShopping();
    await inventoryPage.expectOpened();
    await expect(backpack.addToCartButton).toBeVisible();
    await expect(backpack.addToCartButton).toBeEnabled();
    await expect(bikeLight.removeButton).toBeVisible();
    await expect(bikeLight.removeButton).toBeEnabled();
    await inventoryPage.header.expectCartCount(1);
  });
});
