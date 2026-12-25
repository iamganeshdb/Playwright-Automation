const { expect } = require('@playwright/test');

class Dashboardpage {
  constructor(page) {
    this.page = page;
    this.products = page.locator('.card-body');
    this.cart = page.locator("[routerlink*='cart']");
    this.search = page.locator('form:visible input[placeholder="search"]');
    this.filterForm = page.locator('form:visible');
    this.minPrice = page.locator('form:visible input[placeholder="Min Price"]');
    this.maxPrice = page.locator('form:visible input[placeholder="Max Price"]');
  }

  async SearchProduct(productName) {
    const product = this.products.filter({ hasText: productName }).first();
    await product.getByRole('button', { name: 'Add To Cart' }).click();
  }

  async navigateToCart() {
    await this.cart.click();
  }

  async waitForCatalog() {
    await this.products.first().waitFor({ state: 'visible', timeout: 30000 });
  }

  async searchFor(productName) {
    await this.search.fill(productName);
    await this.search.press('Enter');
  }

  async openProduct(productName) {
    await this.products.filter({ hasText: productName }).first()
      .getByRole('button', { name: 'View' }).click();
  }

  async filterByCategory(category) {
    const checkbox = this.filterForm.locator('.form-group')
      .filter({ hasText: category }).locator('input');
    await checkbox.check();
  }

  async filterBySubcategory(subcategory) {
    const checkbox = this.filterForm.locator('.form-group')
      .filter({ hasText: subcategory }).locator('input');
    await checkbox.check();
  }

  async filterByPrice(minimum, maximum) {
    await this.minPrice.fill(String(minimum));
    await this.maxPrice.fill(String(maximum));
  }

  async submitPriceFilter() {
    await this.maxPrice.press('Enter');
  }

  async verifyCatalog() {
    await expect(this.products).toHaveCount(3);
    for (const productName of ['ADIDAS ORIGINAL', 'ZARA COAT 3', 'IPHONE 13 PRO']) {
      const product = this.products.filter({ hasText: new RegExp(productName, 'i') });
      await expect(product).toBeVisible();
      await expect(product.locator('b')).toHaveText(new RegExp(productName, 'i'));
      await expect(product).toContainText('$');
      await expect(product.getByRole('button', { name: 'View' })).toBeVisible();
      await expect(product.getByRole('button', { name: 'Add To Cart' })).toBeVisible();
    }
  }

  async verifySearchResults(productName) {
    await expect(this.products).toHaveCount(1);
    await expect(this.products.first()).toContainText(productName);
  }

  async verifyNoProducts() {
    await expect(this.products).toHaveCount(0);
    await expect(this.page.getByText('No Products Found', { exact: true })).toBeVisible();
  }

  async verifyFilteredProduct(productName) {
    await expect(this.products).toHaveCount(1);
    await expect(this.products.first()).toContainText(productName);
  }

  async verifyPriceResults() {
    await expect(this.products).toHaveCount(2);
    await expect(this.products.nth(0)).toContainText('ADIDAS ORIGINAL');
    await expect(this.products.nth(1)).toContainText('ZARA COAT 3');
  }
}

module.exports = { Dashboardpage };