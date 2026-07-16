// pages/RegistrationPage.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegistrationPage extends BasePage {
  readonly signupUsernameInput: Locator;
  readonly signupPasswordInput: Locator;
  readonly signupSubmitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.signupUsernameInput = page.locator('#sign-username');
    this.signupPasswordInput = page.locator('#sign-password');
    this.signupSubmitButton = page.locator('button[onclick="register()"]');
  }

  async openSignupModal() {
    await this.signupLink.click();
    await expect(this.signupUsernameInput).toBeVisible();
  }

  async register(username: string, password: string) {
    await this.openSignupModal();
    await this.signupUsernameInput.fill(username);
    await this.signupPasswordInput.fill(password);

    const dialogPromise = this.page.waitForEvent('dialog');
    await this.signupSubmitButton.click();
    const dialog = await dialogPromise;
    const message = dialog.message();
    await dialog.accept();
    return message;
  }
}