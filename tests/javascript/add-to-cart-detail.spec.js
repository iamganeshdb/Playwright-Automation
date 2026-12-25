// Adds a product to the cart from its detail page.
const { test } = require('@playwright/test');
const { login } = require('../../test-utilities/javascript/ecommerce-test-helpers');
const { POManager } = require('../../page-objects/javascript/POManager');

test('adds a product to the cart from its detail page', async ({ page }) => {
  await login(page);
  const po = new POManager(page);
  await po.getDashboardPage().openProduct('ZARA COAT 3');
  await po.getProductDetailsPage().addToCart();
  await po.getDashboardPage().navigateToCart();

  await po.getCartPage().verifyCartContains('ZARA COAT 3');
});
