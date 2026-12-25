// Creates an order through the API, then verifies its details in the authenticated orders UI.
import { request, test } from '@playwright/test';
import { ApiTestUtils, type CreatedOrder } from '../../test-utilities/typescript/api-test-utils';
import { POManager } from '../../page-objects/typescript/POManager';

const loginPayload = {
  userEmail: 'anshika@gmail.com',
  userPassword: 'Iamking@000',
};
const orderPayload = {
  orders: [{ country: 'Afghanistan', productOrderedId: '6960eae1c941646b7a8b3ed3' }],
};

let createdOrder: CreatedOrder;

test.beforeAll(async () => {
  const apiContext = await request.newContext();
  try {
    createdOrder = await new ApiTestUtils(apiContext, loginPayload).createOrder(orderPayload);
  } finally {
    await apiContext.dispose();
  }
});

test('verifies details for an API-created order', async ({ page }) => {
  await page.addInitScript((token: string) => {
    window.localStorage.setItem('token', token);
  }, createdOrder.token);

  const orders = new POManager(page).getOrdersPage();
  await orders.gotoHome();
  await orders.navigateToOrders();
  await orders.openOrder(createdOrder.orderId);
  await orders.verifyOrderDetails(createdOrder.orderId);
});
