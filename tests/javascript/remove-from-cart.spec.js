// Removes a product from the cart and verifies the empty state.
const { test } = require('@playwright/test');
const { addToCart, login } = require('../../test-utilities/javascript/ecommerce-test-helpers');
const { POManager } = require('../../page-objects/javascript/POManager');

test('removes a product from the cart', async ({ page }) => {
  await login(page);
  await addToCart(page);
  const po = new POManager(page);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().verifyCartContains('ZARA COAT 3');

  await po.getCartPage().removeProduct();

  await po.getCartPage().verifyEmpty();
});
