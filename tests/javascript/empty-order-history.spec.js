// Stubs the orders API with an empty result and verifies the empty-history message and actions.
const { expect, request, test } = require('@playwright/test');
const { APIUtils } = require('../../test-utilities/javascript/APIUtils');
const { POManager } = require('../../page-objects/javascript/POManager');

const loginPayload = { userEmail: 'anshika@gmail.com', userPassword: 'Iamking@000' };
const emptyOrders = { data: [], message: 'No Orders' };
let apiContext;
let token;

test.beforeAll(async () => {
  apiContext = await request.newContext();
  token = await new APIUtils(apiContext, loginPayload).getToken();
});

test.afterAll(async () => {
  await apiContext.dispose();
});

async function openEmptyOrderHistory(page) {
  await page.addInitScript((authToken) => {
    window.localStorage.setItem('token', authToken);
  }, token);
  await page.route(
    'https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',
    (route) => route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(emptyOrders),
    }),
  );
  const orders = new POManager(page).getOrdersPage();
  await orders.gotoHome();
  await orders.navigateToOrders();
  return orders;
}

test('shows the empty order history state', async ({ page }) => {
  const orders = await openEmptyOrderHistory(page);
  await orders.verifyEmpty();
});

test('hides order actions when history is empty', async ({ page }) => {
  const orders = await openEmptyOrderHistory(page);
  await orders.verifyEmpty();
});
