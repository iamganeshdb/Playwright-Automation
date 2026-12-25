// Verifies price-range requests display only products in the selected range.
const { test } = require('@playwright/test');
const { login, stubFilteredCatalog } = require('../../test-utilities/javascript/ecommerce-test-helpers');
const { POManager } = require('../../page-objects/javascript/POManager');

test('filters products by minimum and maximum price', async ({ page }) => {
  await stubFilteredCatalog(page);
  await login(page);
  const dashboard = new POManager(page).getDashboardPage();
  await dashboard.filterByPrice(10000, 20000);

  const priceFilterResponse = page.waitForResponse((response) => {
    if (!response.url().includes('/api/ecom/product/get-all-products')) {
      return false;
    }
    const body = JSON.parse(response.request().postData() || '{}');
    return Number(body.minPrice) === 10000 && Number(body.maxPrice) === 20000;
  });
  await dashboard.submitPriceFilter();
  await priceFilterResponse;

  await dashboard.verifyPriceResults();
});
