// Checks matching and empty-result product searches.
const { test } = require('@playwright/test');
const { login } = require('../../test-utilities/javascript/ecommerce-test-helpers');
const { POManager } = require('../../page-objects/javascript/POManager');

test('searches for matching products and displays an empty state for no match', async ({ page }) => {
  await login(page);
  const dashboard = new POManager(page).getDashboardPage();
  await dashboard.searchFor('ZARA COAT 3');
  await dashboard.verifySearchResults('ZARA COAT 3');

  await dashboard.searchFor('no-product-match-xyz');
  await dashboard.verifyNoProducts();
});
