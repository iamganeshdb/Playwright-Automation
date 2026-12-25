// Adds a product to the cart from its detail page.
import { test } from '@playwright/test';
import { login } from '../../test-utilities/typescript/ecommerce-test-helpers';
import { POManager } from '../../page-objects/typescript/POManager';

test('adds a product to the cart from its detail page', async ({ page }) => {
  await login(page);

  const po = new POManager(page);
  await po.getDashboardPage().openProduct('ZARA COAT 3');
  await po.getProductDetailsPage().addToCart();
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().verifyCartContains('ZARA COAT 3');
});
