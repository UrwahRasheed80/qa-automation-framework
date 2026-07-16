// pages/BasePage.ts
import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly loginLink: Locator;
  readonly signupLink: Locator;
  readonly logoutLink: Locator;
  readonly cartLink: Locator;
  readonly loggedInUserLabel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginLink = page.locator('#login2');
    this.signupLink = page.locator('#signin2');
    this.logoutLink = page.locator('#logout2');
    this.cartLink = page.locator('#cartur');
    this.loggedInUserLabel = page.locator('#nameofuser');
  }

  async goto(path: string = '/') {
    await this.page.goto(path);
  }

  async logout() {
    await this.logoutLink.click();
  }

  async expectLoggedInAs(username: string) {
    await expect(this.loggedInUserLabel).toContainText(username);
  }

  async expectLoggedOut() {
    await expect(this.loginLink).toBeVisible();
  }
}