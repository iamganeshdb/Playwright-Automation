// Checks that checkout shows the selected product and payment controls.
const { test } = require('@playwright/test');
const { addToCart, login } = require('../../test-utilities/javascript/ecommerce-test-helpers');
const { POManager } = require('../../page-objects/javascript/POManager');

test('opens checkout with the order summary and payment fields', async ({ page }) => {
  await login(page);
  await addToCart(page);
  const po = new POManager(page);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().openCheckout();
  await po.getCheckoutPage().verifyFields('ZARA COAT 3');
});
