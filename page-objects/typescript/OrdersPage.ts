import { expect, type Locator, type Page } from '@playwright/test';

export class OrdersPage {
  private readonly page: Page;
  private readonly ordersLink: Locator;
  private readonly orderRows: Locator;
  private readonly orderDetails: Locator;
  private readonly emptyMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.ordersLink = page.locator("button[routerlink*='myorders']");
    this.orderRows = page.locator('tbody tr');
    this.orderDetails = page.locator('.col-text');
    this.emptyMessage = page.locator('.mt-4');
  }

  async navigateToOrders(): Promise<void> { await this.ordersLink.click(); }
  async goto(): Promise<void> { await this.page.goto('https://rahulshettyacademy.com/client/#/dashboard/myorders'); }
  async gotoHome(): Promise<void> { await this.page.goto('https://rahulshettyacademy.com/client/'); }

  async openOrder(orderId: string): Promise<void> {
    await expect(this.orderRows.first()).toBeVisible();
    const row = this.orderRows.filter({ hasText: orderId });
    await expect(row).toBeVisible({ timeout: 20000 });
    await row.getByRole('button', { name: 'View' }).click();
  }

  async verifyOrderDetails(orderId: string): Promise<void> {
    await expect(this.orderDetails).toContainText(orderId);
  }

  async verifyOrderInHistory(orderId: string, productName: string): Promise<void> {
    const row = this.orderRows.filter({ hasText: productName });
    await expect(row).toHaveCount(1);
    await expect(row.locator('th')).toContainText(orderId);
  }

  async deleteOrder(productName: string): Promise<void> {
    await this.orderRows.filter({ hasText: productName }).getByRole('button', { name: 'Delete' }).click();
  }

  async verifyEmpty(): Promise<void> {
    await expect(this.emptyMessage).toContainText('No Orders');
  }

  async verifyNoActions(): Promise<void> {
    await expect(this.page.getByRole('button', { name: 'View' })).toHaveCount(0);
  }

  async verifyOrderByText(productName: string): Promise<void> {
    await expect(this.orderRows.filter({ hasText: productName }).first()).toBeVisible();
  }
  async openFirstView(): Promise<void> { await this.page.getByRole('button', { name: 'View' }).first().click(); }
  async verifyUnauthorizedMessage(): Promise<void> {
    await expect(this.page.locator('p').last()).toHaveText('You are not authorize to view this order');
  }
}
