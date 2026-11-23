import { expect, type Locator, type Page } from '@playwright/test';
import { Header } from '@src/components/saucedemo/Header';
import { parsePrice, ProductCard } from '@src/components/saucedemo/ProductCard';
import type { SortOption } from '@src/data/saucedemo';
import { step } from '@src/utils/step';

export class InventoryPage {
  readonly header: Header;
  readonly title: Locator;
  readonly sortSelect: Locator;
  // A Locator can match many elements: this is the "list" (UFit Elems, Selenium List<WebElement>, Selenide $$).
  // It is lazy: elements are looked up again on every use, so it never goes stale.
  readonly cards: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page);
    this.title = page.getByTestId('title');
    this.sortSelect = page.getByTestId('product-sort-container');
    this.cards = page.getByTestId('inventory-item');
  }

  @step('Open inventory page')
  async open(): Promise<void> {
    await this.page.goto('/inventory.html');
    await this.expectOpened();
  }

  @step('Inventory page is opened')
  async expectOpened(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.title).toHaveText('Products');
  }

  /** One card from the list, found by exact product name */
  product(name: string): ProductCard {
    return new ProductCard(this.cards.filter({ has: this.page.getByText(name, { exact: true }) }));
  }

  /** All cards as components. Waits for the first card, because all() itself does not wait. */
  async products(): Promise<ProductCard[]> {
    await expect(this.cards.first()).toBeVisible();
    const roots = await this.cards.all();
    return roots.map((root) => new ProductCard(root));
  }

  async names(): Promise<string[]> {
    return this.cards.getByTestId('inventory-item-name').allInnerTexts();
  }

  async prices(): Promise<number[]> {
    const texts = await this.cards.getByTestId('inventory-item-price').allInnerTexts();
    return texts.map(parsePrice);
  }

  @step('Sort products by "{0}"')
  async sortBy(option: SortOption): Promise<void> {
    await this.sortSelect.selectOption(option);
  }
}
