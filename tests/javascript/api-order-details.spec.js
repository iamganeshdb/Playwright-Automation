// Creates an order through the API, then verifies its details in the authenticated orders UI.
const { request, test } = require('@playwright/test');
const { APIUtils } = require('../../test-utilities/javascript/APIUtils');
const { POManager } = require('../../page-objects/javascript/POManager');
const loginPayload = { userEmail: 'anshika@gmail.com', userPassword: 'Iamking@000' };
const orderPayload = { orders: [{ country: 'Afghanistan', productOrderedId: '6960eae1c941646b7a8b3ed3' }] };

let response;

test.beforeAll(async () => {
  const apiContext = await request.newContext();
  try {
    response = await new APIUtils(apiContext, loginPayload).createOrder(orderPayload);
  } finally {
    await apiContext.dispose();
  }
});

test('verifies details for an API-created order', async ({ page }) => {
  const ordersPage = new POManager(page).getOrdersPage();

  await page.addInitScript((token) => {
    window.localStorage.setItem('token', token);
  }, response.token);

  await ordersPage.gotoHome();
  await ordersPage.navigateToOrders();
  await ordersPage.openOrder(response.orderId);
  await ordersPage.verifyOrderDetails(response.orderId);
});

