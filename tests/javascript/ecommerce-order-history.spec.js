// Logs in, places a ZARA COAT 3 order, and opens the matching entry from order history.
const { test, expect } = require('@playwright/test');
const { POManager } = require('../../page-objects/javascript/POManager');
test('@web places an order and finds it in order history', async ({ page }) => {
    const productName = 'ZARA COAT 3';
    const email = 'anshika@gmail.com';
    const password = 'Iamking@000';

    const po = new POManager(page);
    await po.getLoginPage().goto();
    await po.getLoginPage().validLogin(email, password);
    await po.getDashboardPage().SearchProduct(productName);
    await po.getDashboardPage().navigateToCart();
    await po.getCartPage().verifyCartContains(productName);
    await po.getCartPage().enterDetails('4542 9931 9292 2293', '123');
    await po.getCartPage().addInfo('India');
    await po.getCartPage().verifyOrderConfirmation();
    const confirmationText = await po.getCartPage().getConfirmationText();
    const orderId = confirmationText?.match(/[a-f\d]{24}/i)?.[0];
    if (!orderId) {
        throw new Error('Order confirmation did not include an order ID.');
    }

    await po.getOrdersPage().navigateToOrders();
    await po.getOrdersPage().openOrder(orderId);
});

