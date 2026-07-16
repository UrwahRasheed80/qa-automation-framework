// pages/CartPage.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartRows: Locator;
  readonly placeOrderButton: Locator;
  readonly deleteLinks: Locator;

  constructor(page: Page) {
    super(page);
    this.cartRows = page.locator('#tbodyid tr');
    this.placeOrderButton = page.locator('button[data-target="#orderModal"]');
    this.deleteLinks = page.locator('td a:has-text("Delete")');
  }

  async goToCart() {
    await this.cartLink.click();
    await this.page.waitForSelector('#tbodyid');
  }

  async expectItemInCart(productName: string) {
    await expect(this.page.locator('#tbodyid').getByText(productName)).toBeVisible();
  }

  async expectItemCount(count: number) {
    await expect(this.cartRows).toHaveCount(count);
  }

  async removeFirstItem() {
    await this.deleteLinks.first().click();
    await this.page.waitForTimeout(500);
  }

  async openPlaceOrder() {
    await this.placeOrderButton.click();
  }
}