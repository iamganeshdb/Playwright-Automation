// Verifies that catalog cards show product names, prices, and actions.
import { test } from '@playwright/test';
import { login } from '../../test-utilities/typescript/ecommerce-test-helpers';
import { POManager } from '../../page-objects/typescript/POManager';

test('shows product cards with names, prices, and actions', async ({ page }) => {
  await login(page);

  const dashboard = new POManager(page).getDashboardPage();
  await dashboard.verifyCatalog();
});
