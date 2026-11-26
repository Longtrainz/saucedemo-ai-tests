import { expect, test } from '@fixtures';
import { PRODUCTS } from '@src/data/saucedemo';

test.describe('Cart', () => {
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
