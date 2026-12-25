/// <reference types="node" />

// Saves an authenticated browser state, places an order, and opens it from order history.
import { expect, test, type BrowserContext } from '@playwright/test';
import { POManager } from '../../page-objects/typescript/POManager';

const orderData = require('../../test-utilities/shared/placeOrder.json')[0] as {
  userName: string;
  passWord: string;
  productName: string;
  cardNumber: string;
  cvv: string;
  country: string;
};

let webContext: BrowserContext;

test.beforeAll(async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const po = new POManager(page);
  await po.getLoginPage().goto();
  await po.getLoginPage().validLogin(orderData.userName, orderData.passWord);

  await context.storageState({ path: 'state.json' });
  await context.close();
  webContext = await browser.newContext({ storageState: 'state.json' });
});

test.afterAll(async () => {
  await webContext.close();
});

test('reuses authenticated browser state to inspect an order', async () => {
  const page = await webContext.newPage();
  const po = new POManager(page);
  await po.getOrdersPage().gotoHome();
  await po.getDashboardPage().waitForCatalog();
  await po.getDashboardPage().SearchProduct(orderData.productName);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().verifyCartContains(orderData.productName);
  await po.getCartPage().enterDetails(orderData.cardNumber, orderData.cvv);
  await po.getCartPage().addInfo(orderData.country);
  await po.getCartPage().verifyOrderConfirmation();
  const confirmationText = await po.getCartPage().getConfirmationText();
  const orderId = confirmationText?.match(/[a-f\d]{24}/i)?.[0];
  if (!orderId) {
    throw new Error('Order confirmation did not include an order ID.');
  }
  await po.getOrdersPage().navigateToOrders();
  await po.getOrdersPage().openOrder(orderId);
  await po.getOrdersPage().verifyOrderDetails(orderId);
});
