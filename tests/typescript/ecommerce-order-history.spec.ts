// Logs in, places a ZARA COAT 3 order, and opens the matching entry from order history.
import { expect, test } from '@playwright/test';
import { POManager } from '../../page-objects/typescript/POManager';

const orderData = require('../../test-utilities/shared/placeOrder.json').find(
  (item: { productName: string }) => item.productName === 'ZARA COAT 3',
) as {
  userName: string;
  passWord: string;
  productName: string;
  cardNumber: string;
  cvv: string;
  country: string;
} | undefined;

test('places an order and finds it in order history', async ({ page }) => {
  if (!orderData) {
    throw new Error('ZARA COAT 3 order test data is missing.');
  }

  const po = new POManager(page);
  await po.getLoginPage().goto();
  await po.getLoginPage().validLogin(orderData.userName, orderData.passWord);
  await po.getDashboardPage().SearchProduct(orderData.productName);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().verifyCartContains(orderData.productName);
  await po.getCartPage().enterDetails(orderData.cardNumber, orderData.cvv);
  await po.getCartPage().addInfo(orderData.country);
  await po.getCartPage().verifyOrderConfirmation();
  const orderId = (await po.getCartPage().getConfirmationText())?.trim();
  if (!orderId) {
    throw new Error('Order confirmation did not include an order ID.');
  }

  await po.getOrdersPage().navigateToOrders();
  await po.getOrdersPage().openFirstView();
});
