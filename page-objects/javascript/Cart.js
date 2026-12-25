const { expect } = require('@playwright/test');

class Cart {
  constructor(page) {
    this.page = page;
    this.checkout = page.locator('text=Checkout');
    this.country = page.locator("[placeholder*='Country']");
    this.options = page.locator('.ta-results');
    this.cardNumber = page.locator('.input.txt.text-validated').first();
    this.cvv = page.locator("//div[@class='payment__cc']//div[2]//input[1]");
    this.placeOrder = page.locator('.btnn');
    this.cartItems = page.locator('h3');
    this.removeButton = page.locator('button.btn-danger');
  }

  async addInfo(country) {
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

  async enterDetails(cardNumber, cvv) {
    await this.checkout.click();
    await this.cardNumber.fill(cardNumber);
    await this.cvv.fill(cvv);
  }

  async openCheckout() {
    await this.checkout.click();
  }

  async removeProduct() {
    await this.removeButton.click();
  }

  async verifyCartContains(productName) {
    await expect(this.page.locator('h3').filter({ hasText: productName })).toBeVisible();
  }

  async verifyEmpty() {
    await expect(this.page.getByText('No Products in Your Cart !', { exact: true })).toBeVisible();
    await expect(this.page.getByRole('button', { name: 'Checkout' })).toHaveCount(0);
  }

  async verifyOrderConfirmation() {
    await expect(this.page.getByRole('heading', { name: /Thankyou for the order/i })).toBeVisible({ timeout: 60000 });
  }

  async getConfirmationText() {
    return this.page.locator('label.ng-star-inserted').textContent();
  }
}

module.exports = { Cart };