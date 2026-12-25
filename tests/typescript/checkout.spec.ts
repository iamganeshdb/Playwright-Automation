// Checks that checkout shows the selected product and payment controls.
import { test } from '@playwright/test';
import { addToCart, login } from '../../test-utilities/typescript/ecommerce-test-helpers';
import { POManager } from '../../page-objects/typescript/POManager';

test('opens checkout with the order summary and payment fields', async ({ page }) => {
  await login(page);
  await addToCart(page);
  const po = new POManager(page);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().openCheckout();
  await po.getCheckoutPage().verifyFields('ZARA COAT 3');
});
