// Checks product information on the catalog detail page.
const { test } = require('@playwright/test');
const { login } = require('../../test-utilities/javascript/ecommerce-test-helpers');
const { POManager } = require('../../page-objects/javascript/POManager');

test('opens a product detail page with its name, price, and cart action', async ({ page }) => {
  await login(page);
  const po = new POManager(page);
  await po.getDashboardPage().openProduct('ZARA COAT 3');
  await po.getProductDetailsPage().verifyProduct('ZARA COAT 3', '$ 11500');
});
