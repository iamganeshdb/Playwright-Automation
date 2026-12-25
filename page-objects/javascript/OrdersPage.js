const { expect } = require('@playwright/test');

class OrdersPage {
  constructor(page) {
    this.page = page;
    this.ordersLink = page.locator("button[routerlink*='myorders']");
    this.orderRows = page.locator('tbody tr');
    this.orderDetails = page.locator('.col-text');
    this.emptyMessage = page.locator('.mt-4');
    this.viewButtons = page.getByRole('button', { name: 'View' });
  }

  async navigateToOrders() {
    await this.ordersLink.click();
  }

  async openOrder(orderId) {
    await expect(this.orderRows.first()).toBeVisible();
    const orderRow = this.orderRows.filter({ hasText: orderId });
    await expect(orderRow).toBeVisible();
    await orderRow.getByRole('button', { name: 'View' }).click();
  }

  async verifyOrderDetails(orderId) {
    await expect(this.orderDetails).toContainText(orderId);
  }

  async goto() {
    await this.page.goto('https://rahulshettyacademy.com/client/#/dashboard/myorders');
  }

  async gotoHome() {
    await this.page.goto('https://rahulshettyacademy.com/client/');
  }

  async verifyOrderInHistory(orderId, productName) {
    const row = this.orderRows.filter({ hasText: productName });
    await expect(row).toHaveCount(1);
    await expect(row.locator('th')).toContainText(orderId);
  }

  async deleteOrder(productName) {
    const row = this.orderRows.filter({ hasText: productName });
    await row.getByRole('button', { name: 'Delete' }).click();
  }

  async verifyEmpty() {
    await expect(this.emptyMessage).toContainText('No Orders');
  }

  async verifyNoActions() {
    await expect(this.viewButtons).toHaveCount(0);
  }

  async verifyOrderByText(productName) {
    await expect(this.orderRows.filter({ hasText: productName }).first()).toBeVisible();
  }

  async openFirstView() {
    await this.page.getByRole('button', { name: 'View' }).first().click();
  }

  async verifyUnauthorizedMessage() {
    await expect(this.page.locator('p').last()).toHaveText('You are not authorize to view this order');
  }
}

module.exports = { OrdersPage };
