import { expect, type Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async verifyFields(productName: string): Promise<void> {
    await expect(this.page.getByText(productName, { exact: true })).toBeVisible();
    await expect(this.page.locator('.input.txt.text-validated').first()).toBeVisible();
    await expect(this.page.locator('input[placeholder="Select Country"]')).toBeVisible();
  }

  async submitInvalidDetails(country: string): Promise<void> {
    await this.page.locator('.input.txt.text-validated').first().fill('123');
    await this.page.locator("//div[@class='payment__cc']//div[2]//input[1]").fill('invalid');
    await this.page.locator('input[placeholder="Select Country"]').pressSequentially(country.slice(0, 3), { delay: 100 });
    const options = this.page.locator('.ta-results button');
    await options.first().waitFor({ state: 'visible' });
    const labels = await options.allTextContents();
    const index = labels.findIndex((label) => label.trim() === country);
    if (index === -1) throw new Error(`Country option "${country}" was not found.`);
    await options.nth(index).click();
    await this.page.locator('.btnn').click();
  }

  async verifyRejectedRequest(): Promise<void> {
    await expect(this.page.getByText('Unknown error occured', { exact: true })).toBeVisible();
    await expect(this.page.getByText(/Order Placed Successfully/i)).toHaveCount(0);
  }
}
