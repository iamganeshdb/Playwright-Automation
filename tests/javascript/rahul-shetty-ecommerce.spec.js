// Places an order from shared test data and verifies that the generated order appears in history.
const { test, expect } = require('@playwright/test');
const { POManager } = require('../../page-objects/javascript/POManager');
const orderData = require('../../test-utilities/shared/placeOrder.json').find(({ productName }) => productName === 'ZARA COAT 3');

test('Ecommerce end-to-end flow from login to order confirmation', async ({ page }) => {
  if (!orderData) {
    throw new Error('ZARA COAT 3 order test data is missing.');
  }
  const { userName: email, passWord: password, productName, cardNumber, cvv, country } = orderData;

  const po = new POManager(page);
  await po.getLoginPage().goto();
  await po.getLoginPage().validLogin(email, password);
  await po.getDashboardPage().SearchProduct(productName);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().verifyCartContains(productName);
  await po.getCartPage().enterDetails(cardNumber, cvv);
  await po.getCartPage().addInfo(country);
  await po.getCartPage().verifyOrderConfirmation();
  const orderId = (await po.getCartPage().getConfirmationText())?.trim();
  expect(orderId).toBeTruthy();
  await po.getOrdersPage().navigateToOrders();
  await po.getOrdersPage().verifyOrderByText(productName);
});
