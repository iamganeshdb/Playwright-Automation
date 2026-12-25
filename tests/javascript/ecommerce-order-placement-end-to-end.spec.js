// Completes a customer order and verifies the confirmation and resulting order-history entry.
const { test, expect } = require('@playwright/test');
const { POManager } = require('../../page-objects/javascript/POManager');

test('completes checkout and verifies order history', async ({ page }) => {
  const email = 'ganeshplaywright@gmail.com';
  const password = '9731@Ganesh';
  const productName = 'ZARA COAT 3';
  const cardNumber = '4542 9931 9292 2293';
  const cvv = '123';
  const country = 'India';

  test.setTimeout(180000);

  const po = new POManager(page);
  await po.getLoginPage().goto();
  await po.getLoginPage().validLogin(email, password);
  await po.getDashboardPage().SearchProduct(productName);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().verifyCartContains(productName);
  await po.getCartPage().enterDetails(cardNumber, cvv);
  await po.getCartPage().addInfo(country);
  await po.getCartPage().verifyOrderConfirmation();
  await po.getOrdersPage().navigateToOrders();
  await po.getOrdersPage().verifyOrderByText(productName);
});
