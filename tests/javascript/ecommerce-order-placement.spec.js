// Uses the cart page object to complete checkout and verify the order confirmation.
const { test, expect } = require('@playwright/test');
const { Cart } = require('../../page-objects/javascript/Cart.js');
const { POManager } = require('../../page-objects/javascript/POManager');
test("places an order through checkout and verifies confirmation", async ({ page }) => {
    const productName="ZARA COAT 3";
    const email="ganeshplaywright@gmail.com"
    const po = new POManager(page);
    await po.getLoginPage().goto();
    await po.getLoginPage().validLogin(email, "9731@Ganesh");
    await po.getDashboardPage().SearchProduct(productName);
    await po.getDashboardPage().navigateToCart();
    await po.getCartPage().verifyCartContains(productName);
    await po.getCartPage().enterDetails("4542 9931 9292 2293", "123");
    await po.getCartPage().addInfo("India");
    await po.getCartPage().verifyOrderConfirmation();

}
); 


