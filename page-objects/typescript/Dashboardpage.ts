import { expect, type Locator, type Page } from '@playwright/test';

export class DashboardPage {
  private readonly products: Locator;
  private readonly cart: Locator;
  private readonly search: Locator;
  private readonly filterForm: Locator;
  private readonly minPrice: Locator;
  private readonly maxPrice: Locator;
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    this.products = page.locator('.card-body');
    this.cart = page.locator("[routerlink*='cart']");
    this.search = page.locator('form:visible input[placeholder="search"]');
    this.filterForm = page.locator('form:visible');
    this.minPrice = page.locator('form:visible input[placeholder="Min Price"]');
    this.maxPrice = page.locator('form:visible input[placeholder="Max Price"]');
  }

  async SearchProduct(productName: string): Promise<void> {
    const product = this.products.filter({ hasText: productName }).first();
    await product.getByRole('button', { name: 'Add To Cart' }).click();
  }

  async navigateToCart(): Promise<void> {
    await this.cart.click();
  }

  async waitForCatalog(): Promise<void> {
    await this.products.first().waitFor({ state: 'visible', timeout: 30000 });
  }

  async searchFor(productName: string): Promise<void> {
    await this.search.fill(productName);
    await this.search.press('Enter');
  }

  async openProduct(productName: string): Promise<void> {
    await this.products.filter({ hasText: productName }).first()
      .getByRole('button', { name: 'View' }).click();
  }

  async filterByCategory(category: string): Promise<void> {
    await this.filterForm.locator('.form-group').filter({ hasText: category }).locator('input').check();
  }

  async filterBySubcategory(subcategory: string): Promise<void> {
    await this.filterForm.locator('.form-group').filter({ hasText: subcategory }).locator('input').check();
  }

  async filterByPrice(minimum: number, maximum: number): Promise<void> {
    await this.minPrice.fill(String(minimum));
    await this.maxPrice.fill(String(maximum));
  }

  async submitPriceFilter(): Promise<void> {
    await this.maxPrice.press('Enter');
  }

  async verifyCatalog(): Promise<void> {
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

  async verifySearchResults(productName: string): Promise<void> {
    await expect(this.products).toHaveCount(1);
    await expect(this.products.first()).toContainText(productName);
  }

  async verifyNoProducts(): Promise<void> {
    await expect(this.products).toHaveCount(0);
  }

  async verifyFilteredProduct(productName: string | RegExp): Promise<void> {
    await expect(this.products).toHaveCount(1);
    await expect(this.products.first()).toContainText(productName);
  }

  async verifyPriceResults(): Promise<void> {
    await expect(this.products).toHaveCount(2);
    await expect(this.products.nth(0)).toContainText('ADIDAS ORIGINAL');
    await expect(this.products.nth(1)).toContainText('ZARA COAT 3');
  }
}