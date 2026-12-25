const { expect } = require('@playwright/test');

class ProductDetailsPage {
  constructor(page) {
    this.page = page;
  }

  async verifyProduct(productName, price) {
    await expect(this.page.getByText(productName, { exact: true })).toBeVisible();
    await expect(this.page.getByText(price, { exact: true })).toBeVisible();
    await expect(this.page.getByRole('button', { name: 'Add To Cart' })).toBeVisible();
  }

  async addToCart() {
    await this.page.getByRole('button', { name: 'Add To Cart' }).click();
  }
}

module.exports = { ProductDetailsPage };
