// Verifies order history renders a deterministic order returned by the API.
import { test } from '@playwright/test';
import { login, mockOrder, stubOrderHistory } from '../../test-utilities/typescript/ecommerce-test-helpers';
import { POManager } from '../../page-objects/typescript/POManager';

test('shows order history entries and their available actions', async ({ page }) => {
  await stubOrderHistory(page);
  await login(page);
  const orders = new POManager(page).getOrdersPage();
  await orders.navigateToOrders();
  await orders.verifyOrderInHistory(mockOrder._id, mockOrder.productName);
});
