// Verifies failed checkout requests show feedback without creating a real order.
import { expect, test } from '@playwright/test';
import { addToCart, login, selectCountry } from '../../test-utilities/typescript/ecommerce-test-helpers';
import { POManager } from '../../page-objects/typescript/POManager';

test('shows an error when invalid checkout data is rejected', async ({ page }) => {
  let interceptedOrderRequest = false;
  await page.route('**/api/ecom/order/create-order', async (route) => {
    interceptedOrderRequest = true;
    await route.abort();
  });

  await login(page);
  await addToCart(page);
  const po = new POManager(page);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().openCheckout();
  await po.getCheckoutPage().submitInvalidDetails('India');
  await po.getCheckoutPage().verifyRejectedRequest();
  expect(interceptedOrderRequest).toBe(true);
});
