// Completes a customer order and verifies the confirmation and resulting order-history entry.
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

test('completes checkout and verifies order history', async ({ page }) => {
  if (!orderData) {
    throw new Error('ZARA COAT 3 order test data is missing.');
  }

  test.setTimeout(180000);
  const po = new POManager(page);
  await po.getLoginPage().goto();
  await po.getLoginPage().validLogin(orderData.userName, orderData.passWord);
  await po.getDashboardPage().SearchProduct(orderData.productName);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().verifyCartContains(orderData.productName);
  await po.getCartPage().enterDetails(orderData.cardNumber, orderData.cvv);
  await po.getCartPage().addInfo(orderData.country);
  await po.getCartPage().verifyOrderConfirmation();
  await po.getOrdersPage().navigateToOrders();
  await po.getOrdersPage().verifyOrderByText(orderData.productName);
});
