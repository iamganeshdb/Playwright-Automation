// Mocks an empty orders response and verifies the empty-history message and missing order actions.
import { request, test } from '@playwright/test';
import { ApiTestUtils } from '../../test-utilities/typescript/api-test-utils';
import { POManager } from '../../page-objects/typescript/POManager';

const loginPayload = {
  userEmail: 'anshika@gmail.com',
  userPassword: 'Iamking@000',
};
const emptyOrders = { data: [], message: 'No Orders' };
let token: string;

test.beforeAll(async () => {
  const apiContext = await request.newContext();
  try {
    token = await new ApiTestUtils(apiContext, loginPayload).getToken();
  } finally {
    await apiContext.dispose();
  }
});

async function openEmptyOrderHistory(page: import('@playwright/test').Page) {
  await page.addInitScript((authToken: string) => {
    window.localStorage.setItem('token', authToken);
  }, token);
  await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(emptyOrders) }),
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
  await orders.verifyNoActions();
});
