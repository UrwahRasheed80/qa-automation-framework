// pages/CheckoutPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export interface CheckoutDetails {
  name: string;
  country: string;
  city: string;
  creditCard: string;
  month: string;
  year: string;
}

export class CheckoutPage extends BasePage {
  readonly nameInput: Locator;
  readonly countryInput: Locator;
  readonly cityInput: Locator;
  readonly cardInput: Locator;
  readonly monthInput: Locator;
  readonly yearInput: Locator;
  readonly purchaseButton: Locator;

  constructor(page: Page) {
    super(page);
    this.nameInput = page.locator('#name');
    this.countryInput = page.locator('#country');
    this.cityInput = page.locator('#city');
    this.cardInput = page.locator('#card');
    this.monthInput = page.locator('#month');
    this.yearInput = page.locator('#year');
    this.purchaseButton = page.getByRole('button', { name: 'Purchase' });
  }

  async fillCheckoutForm(details: CheckoutDetails) {
    await this.nameInput.fill(details.name);
    await this.countryInput.fill(details.country);
    await this.cityInput.fill(details.city);
    await this.cardInput.fill(details.creditCard);
    await this.monthInput.fill(details.month);
    await this.yearInput.fill(details.year);
  }

  async submitPurchase(): Promise<string> {
    await this.purchaseButton.click();
    const confirmation = this.page.locator('.sweet-alert h2');
    await confirmation.waitFor({ state: 'visible' });
    return confirmation.textContent() as unknown as string;
  }
}