// pages/ProductsPage.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly productCards: Locator;

  constructor(page: Page) {
    super(page);
    this.productCards = page.locator('.card-title a');
  }

  async filterByCategory(category: string) {
    await this.page.getByRole('link', { name: category, exact: true }).click();
    await this.page.waitForLoadState('networkidle');
  }

  async expectProductsVisible() {
    await expect(this.productCards.first()).toBeVisible();
  }

  productByName(name: string): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }

  async openProduct(name: string) {
    await this.productByName(name).click();
  }

  async addOpenProductToCart() {
    this.page.once('dialog', async (dialog) => {
      await dialog.accept();
    });
    await this.page.getByRole('link', { name: 'Add to cart' }).click();
    await this.page.waitForTimeout(500);
  }
}