// Verifies order history renders a deterministic order returned by the API.
const { expect, test } = require('@playwright/test');
const { login, mockOrder, stubOrderHistory } = require('../../test-utilities/javascript/ecommerce-test-helpers');
const { POManager } = require('../../page-objects/javascript/POManager');

test('shows order history entries and their available actions', async ({ page }) => {
  await stubOrderHistory(page);
  await login(page);
  const orders = new POManager(page).getOrdersPage();
  await orders.navigateToOrders();
  await orders.verifyOrderInHistory(mockOrder._id, mockOrder.productName);
});
