// Checks that authentication, cart, checkout, and orders survive navigation and refresh.
import { test } from '@playwright/test';
import { addToCart, login, mockOrder, stubOrderHistory } from '../../test-utilities/typescript/ecommerce-test-helpers';
import { POManager } from '../../page-objects/typescript/POManager';

test('keeps the session consistent through refresh and navigation', async ({ page }) => {
  await stubOrderHistory(page);
  await login(page);
  const po = new POManager(page);
  await page.reload();
  await po.getDashboardPage().waitForCatalog();

  await addToCart(page);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().verifyCartContains('ZARA COAT 3');
  await page.reload();
  await po.getCartPage().verifyCartContains('ZARA COAT 3');
  await po.getCartPage().openCheckout();
  await po.getCheckoutPage().verifyFields('ZARA COAT 3');
  await po.getOrdersPage().goto();
  await po.getOrdersPage().verifyOrderByText(mockOrder.productName);
});
