// Submits the Angular practice form, checks its success message, and adds Nokia Edge to the cart.
import { test } from '@playwright/test';
import { POManager } from '../../page-objects/typescript/POManager';

test('submits the practice form and adds a product to the cart', async ({ page }) => {
  const practice = new POManager(page).getAngularPracticePage();
  await practice.goto();
  await practice.submitForm('12345678');
  await practice.verifySuccess();
  await practice.openShopAndAddProduct('Nokia Edge');
});
