import { expect, type Locator } from '@playwright/test';
import { step } from '@src/utils/step';

/**
 * One product card. A component gets a root Locator and searches only inside it,
 * so the same class works for a card on the inventory page and for a row in the cart.
 * (UFit: a component with `@Selector("") Elem self`; Selenide: Container with @Self.)
 */
export class ProductCard {
  readonly name: Locator;
  readonly description: Locator;
  readonly price: Locator;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.getByTestId('inventory-item-name');
    this.description = root.getByTestId('inventory-item-desc');
    this.price = root.getByTestId('inventory-item-price');
    this.addToCartButton = root.getByRole('button', { name: 'Add to cart' });
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  @step()
  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
    await expect(this.removeButton).toBeVisible();
  }

  @step()
  async remove(): Promise<void> {
    await this.removeButton.click();
  }

  async priceValue(): Promise<number> {
    return parsePrice(await this.price.innerText());
  }
}

// "$29.99" -> 29.99
export const parsePrice = (text: string): number => Number(text.replace(/[^\d.]/g, ''));
