import { expect, type Locator, type Page } from '@playwright/test';
import type { Credentials } from '@src/data/saucedemo';
import { step } from '@src/utils/step';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  // getByTestId('username') finds [data-test="username"]: the attribute is set by testIdAttribute in the config
  constructor(private readonly page: Page) {
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.error = page.getByTestId('error');
  }

  @step('Open login page')
  async open(): Promise<void> {
    await this.page.goto('/');
    await expect(this.loginButton).toBeVisible();
  }

  @step('Log in as {0}')
  async login({ username, password }: Credentials): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  @step('Login error contains "{0}"')
  async expectError(text: string): Promise<void> {
    await expect(this.error).toContainText(text);
  }
}
