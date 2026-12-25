// Removes a product from the cart and verifies the empty state.
import { test } from '@playwright/test';
import { addToCart, login } from '../../test-utilities/typescript/ecommerce-test-helpers';
import { POManager } from '../../page-objects/typescript/POManager';

test('removes a product from the cart', async ({ page }) => {
  await login(page);
  await addToCart(page);
  const po = new POManager(page);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().verifyCartContains('ZARA COAT 3');
  await po.getCartPage().removeProduct();
  await po.getCartPage().verifyEmpty();
});
