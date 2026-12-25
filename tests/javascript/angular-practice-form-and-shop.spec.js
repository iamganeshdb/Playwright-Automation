// Submits the Angular practice form, checks its success message, and adds Nokia Edge to the cart.
const { test, expect } = require('@playwright/test');
const { POManager } = require('../../page-objects/javascript/POManager');

test("submits the practice form and adds a product to the cart", async ({ page }) => {
    const practice = new POManager(page).getAngularPracticePage();
    await practice.goto();
    await practice.submitForm("12345678");
    
    await practice.verifySuccess();
    
    await practice.openShopAndAddProduct("Nokia Edge");
});
