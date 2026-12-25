// Places an order from shared test data and verifies that the generated order appears in history.
import { expect, test } from '@playwright/test';
import { POManager } from '../../page-objects/typescript/POManager';

interface OrderData {
  userName: string;
  passWord: string;
  productName: string;
  cardNumber: string;
  cvv: string;
  country: string;
}

const orderData = require('../../test-utilities/shared/placeOrder.json').find(
  (item: OrderData) => item.productName === 'ZARA COAT 3',
) as OrderData | undefined;

test('completes the e-commerce flow from login to order confirmation', async ({ page }) => {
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
  await po.getOrdersPage().verifyOrderByText(orderData.productName);
});
