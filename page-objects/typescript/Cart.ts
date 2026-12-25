import { expect, type Locator, type Page } from '@playwright/test';

export class CartPage {
  private readonly page: Page;
  private readonly checkout: Locator;
  private readonly country: Locator;
  private readonly options: Locator;
  private readonly cardNumber: Locator;
  private readonly cvv: Locator;
  private readonly placeOrder: Locator;
  private readonly removeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkout = page.locator('text=Checkout');
    this.country = page.locator("[placeholder*='Country']");
    this.options = page.locator('.ta-results');
    this.cardNumber = page.locator('.input.txt.text-validated').first();
    this.cvv = page.locator("//div[@class='payment__cc']//div[2]//input[1]");
    this.placeOrder = page.locator('.btnn');
    this.removeButton = page.locator('button.btn-danger');
  }

  async addInfo(country: string): Promise<void> {
    await this.country.pressSequentially(country.slice(0, 3), { delay: 1000 });
    await this.options.waitFor();
    const buttons = this.options.locator('button');
    const labels = await buttons.allTextContents();
    const countryIndex = labels.findIndex((label) => label.trim() === country);
    if (countryIndex === -1) {
      throw new Error(`Country option "${country}" was not found.`);
    }
    await buttons.nth(countryIndex).click();
    await this.options.waitFor({ state: 'hidden' });
    await this.placeOrder.click();
  }

  async enterDetails(cardNumber: string, cvv: string): Promise<void> {
    await this.checkout.click();
    await this.cardNumber.fill(cardNumber);
    await this.cvv.fill(cvv);
  }

  async openCheckout(): Promise<void> {
    await this.page.getByRole('button', { name: 'Checkout' }).click();
  }

  async removeProduct(): Promise<void> {
    await this.removeButton.click();
  }

  async verifyCartContains(productName: string): Promise<void> {
    await expect(this.page.locator('h3').filter({ hasText: productName })).toBeVisible();
  }

  async verifyEmpty(): Promise<void> {
    await expect(this.page.getByText('No Products in Your Cart !', { exact: true })).toBeVisible();
    await expect(this.page.getByRole('button', { name: 'Checkout' })).toHaveCount(0);
  }

  async verifyOrderConfirmation(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: /Thankyou for the order/i })).toBeVisible({ timeout: 60000 });
  }

  async getConfirmationText(): Promise<string | null> {
    return this.page.locator('label.ng-star-inserted').textContent();
  }
}