import { expect, type Locator, type Page } from '@playwright/test';
import { step } from '@src/utils/step';

/** Header with the cart icon and the burger menu: the same on every saucedemo page after login. */
export class Header {
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutLink = page.getByTestId('logout-sidebar-link');
  }

  @step('Open cart')
  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  @step('Log out')
  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutLink.click();
  }

  @step('Cart badge shows {0}')
  async expectCartCount(count: number): Promise<void> {
    // An empty cart has no badge at all
    if (count === 0) {
      await expect(this.cartBadge).toBeHidden();
    } else {
      await expect(this.cartBadge).toHaveText(String(count));
    }
  }
}
