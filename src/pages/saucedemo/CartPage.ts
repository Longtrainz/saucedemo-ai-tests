import { expect, type Locator, type Page } from '@playwright/test';
import { ProductCard } from '@src/components/saucedemo/ProductCard';
import { step } from '@src/utils/step';

export class CartPage {
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly itemQuantities: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('inventory-item');
    this.itemNames = this.items.getByTestId('inventory-item-name');
    this.itemQuantities = this.items.getByTestId('item-quantity');
    this.checkoutButton = page.getByTestId('checkout');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
  }

  @step('Cart page is opened')
  async expectOpened(): Promise<void> {
    await expect(this.page).toHaveURL(/cart\.html/);
    await expect(this.checkoutButton).toBeVisible();
  }

  // Cart rows have the same markup as inventory cards, so the component is reused
  item(name: string): ProductCard {
    return new ProductCard(this.items.filter({ has: this.page.getByText(name, { exact: true }) }));
  }

  @step('Continue shopping')
  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  @step('Go to checkout')
  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
