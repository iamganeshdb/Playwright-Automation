// Verifies an empty cart has no checkout action.
import { test } from '@playwright/test';
import { login } from '../../test-utilities/typescript/ecommerce-test-helpers';
import { POManager } from '../../page-objects/typescript/POManager';

test('shows the empty cart state and prevents checkout', async ({ page }) => {
  await login(page);
  const po = new POManager(page);
  await po.getDashboardPage().navigateToCart();
  await po.getCartPage().verifyEmpty();
});
