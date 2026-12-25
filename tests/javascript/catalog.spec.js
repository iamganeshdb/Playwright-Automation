// Verifies that catalog cards show product names, prices, and actions.
const { test } = require('@playwright/test');
const { login } = require('../../test-utilities/javascript/ecommerce-test-helpers');
const { POManager } = require('../../page-objects/javascript/POManager');

test('shows product cards with names, prices, and actions', async ({ page }) => {
  await login(page);
  const po = new POManager(page);
  await po.getDashboardPage().verifyCatalog();
});
