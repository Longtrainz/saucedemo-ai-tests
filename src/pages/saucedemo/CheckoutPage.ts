import { expect, type Locator, type Page } from '@playwright/test';
import { parsePrice } from '@src/components/saucedemo/ProductCard';
import type { Customer } from '@src/data/factories';
import { step } from '@src/utils/step';

/** All three checkout steps: "Your information" -> "Overview" -> "Complete". */
export class CheckoutPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly error: Locator;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly itemQuantities: Locator;
  readonly itemTotal: Locator;
  readonly finishButton: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.cancelButton = page.getByTestId('cancel');
    this.error = page.getByTestId('error');
    this.items = page.getByTestId('inventory-item');
    this.itemNames = this.items.getByTestId('inventory-item-name');
    this.itemQuantities = this.items.getByTestId('item-quantity');
    this.itemTotal = page.getByTestId('subtotal-label');
    this.finishButton = page.getByTestId('finish');
    this.completeHeader = page.getByTestId('complete-header');
  }

  @step('Fill customer information')
  async fillCustomer(customer: Customer): Promise<void> {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.postalCode.fill(customer.postalCode);
    await this.continueButton.click();
  }

  @step('Cancel checkout')
  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  /** "Item total: $39.98" -> 39.98 */
  async itemTotalValue(): Promise<number> {
    await expect(this.itemTotal).toBeVisible();
    return parsePrice(await this.itemTotal.innerText());
  }

  @step('Finish order')
  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  @step('Order is complete')
  async expectComplete(): Promise<void> {
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }
}
