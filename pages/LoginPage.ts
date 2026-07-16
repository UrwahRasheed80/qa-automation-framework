// pages/LoginPage.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginSubmitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#loginusername');
    this.passwordInput = page.locator('#loginpassword');
    this.loginSubmitButton = page.locator('button[onclick="logIn()"]');
  }

  async openLoginModal() {
    await this.loginLink.click();
    await expect(this.usernameInput).toBeVisible();
  }

  async login(username: string, password: string) {
    await this.openLoginModal();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginSubmitButton.click();
  }

  async expectLoginAlert(expectedText: string) {
    this.page.once('dialog', async (dialog) => {
      expect(dialog.message()).toContain(expectedText);
      await dialog.accept();
    });
  }
}