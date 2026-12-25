// Checks that authentication, cart, checkout, and orders survive navigation and refresh.
const { expect, test } = require('@playwright/test');
const { addToCart, login, mockOrder, stubOrderHistory } = require('../../test-utilities/javascript/ecommerce-test-helpers');
const { POManager } = require('../../page-objects/javascript/POManager');

test('keeps the session consistent through refresh and navigation', async ({ page }) => {
  await stubOrderHistory(page);
  await login(page);
  const po = new POManager(page);
  await page.reload();
  await po.getDashboardPage().waitForCatalog();

  await addToCart(page);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().verifyCartContains('ZARA COAT 3');
  await page.reload();
  await po.getCartPage().verifyCartContains('ZARA COAT 3');

  await po.getCartPage().openCheckout();
  await po.getCheckoutPage().verifyFields('ZARA COAT 3');
  await po.getOrdersPage().goto();
  await po.getOrdersPage().verifyOrderInHistory(mockOrder._id, mockOrder.productName);
});
