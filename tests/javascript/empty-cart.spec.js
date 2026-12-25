// Verifies an empty cart has no checkout action.
const { test } = require('@playwright/test');
const { login } = require('../../test-utilities/javascript/ecommerce-test-helpers');
const { POManager } = require('../../page-objects/javascript/POManager');

test('shows the empty cart state and prevents checkout', async ({ page }) => {
  await login(page);
  const po = new POManager(page);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().verifyEmpty();
});
