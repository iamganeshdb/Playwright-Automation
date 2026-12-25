// Runs the configured product checkout flows through the TypeScript page objects.
import { test } from '@playwright/test';
import { POManager } from '../../page-objects/typescript/POManager';

interface OrderData {
  userName: string;
  passWord: string;
  productName: string;
  cardNumber: string;
  cvv: string;
  country: string;
}

const placeOrderData = require('../../test-utilities/shared/placeOrder.json') as OrderData[];

for (const data of placeOrderData) {
  test(`places an order for ${data.productName} using TypeScript page objects`, async ({ page }) => {
    test.setTimeout(180000);
    const pageObjects = new POManager(page);
    const loginPage = pageObjects.getLoginPage();
    const cartPage = pageObjects.getCartPage();

    await loginPage.goto();
    await loginPage.validLogin(data.userName, data.passWord);

    const dashboardPage = pageObjects.getDashboardPage();
    await dashboardPage.SearchProduct(data.productName);
    await dashboardPage.navigateToCart();
    await cartPage.enterDetails(data.cardNumber, data.cvv);
    await cartPage.addInfo(data.country);

    const confirmationText = await cartPage.getConfirmationText();
    const orderId = confirmationText?.match(/[a-f\d]{24}/i)?.[0];
    if (!orderId) {
      throw new Error('Order confirmation did not include an order ID.');
    }

    await pageObjects.getOrdersPage().navigateToOrders();
    await pageObjects.getOrdersPage().openOrder(orderId);
    await pageObjects.getOrdersPage().verifyOrderDetails(orderId);
  });
}

