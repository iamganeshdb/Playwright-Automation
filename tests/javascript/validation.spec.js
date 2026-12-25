// Verifies failed checkout requests show feedback without creating a real order.
const { expect, test } = require('@playwright/test');
const { addToCart, login, selectCountry } = require('../../test-utilities/javascript/ecommerce-test-helpers');
const { POManager } = require('../../page-objects/javascript/POManager');

test('shows an error when invalid checkout data is rejected', async ({ page }) => {
  let interceptedOrderRequest = false;
  await page.route('**/api/ecom/order/create-order', async (route) => {
    interceptedOrderRequest = true;
    await route.abort();
  });

  await login(page);
  await addToCart(page);
  const po = new POManager(page);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().openCheckout();
  await po.getCheckoutPage().submitInvalidDetails('India');

  await po.getCheckoutPage().verifyRejectedRequest();
  expect(interceptedOrderRequest).toBe(true);
});
