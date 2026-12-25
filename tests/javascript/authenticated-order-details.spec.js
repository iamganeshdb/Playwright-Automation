// Saves an authenticated browser state, places an order, and opens it from order history.
const { expect, test } = require('@playwright/test');
const { POManager } = require('../../page-objects/javascript/POManager');
let webContext;

test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const po = new POManager(page);
    await po.getLoginPage().goto();
    await po.getLoginPage().validLogin('ganeshplaywright@gmail.com', '9731@Ganesh');
    await context.storageState({ path: 'state.json' });
    webContext = await browser.newContext({ storageState: 'state.json' });
});

test('reuses authenticated browser state to inspect an order', async () => {
    const productName = 'ZARA COAT 3';
    const page = await webContext.newPage();
    const po = new POManager(page);
    await po.getOrdersPage().gotoHome();
    await po.getDashboardPage().waitForCatalog();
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
    await po.getOrdersPage().verifyOrderDetails(orderId);
});


