// Checks product information on the catalog detail page.
import { test } from '@playwright/test';
import { login } from '../../test-utilities/typescript/ecommerce-test-helpers';
import { POManager } from '../../page-objects/typescript/POManager';

test('opens a product detail page with its name, price, and cart action', async ({ page }) => {
  await login(page);

  const po = new POManager(page);
  await po.getDashboardPage().openProduct('ZARA COAT 3');
  await po.getProductDetailsPage().verifyProduct('ZARA COAT 3', '$ 11500');
});
