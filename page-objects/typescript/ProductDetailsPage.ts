import { expect, type Page } from '@playwright/test';

export class ProductDetailsPage {
  constructor(private readonly page: Page) {}

  async verifyProduct(productName: string, price: string): Promise<void> {
    await expect(this.page.getByText(productName, { exact: true })).toBeVisible();
    await expect(this.page.getByText(price, { exact: true })).toBeVisible();
    await expect(this.page.getByRole('button', { name: 'Add To Cart' })).toBeVisible();
  }

  async addToCart(): Promise<void> {
    await this.page.getByRole('button', { name: 'Add To Cart' }).click();
  }
}
