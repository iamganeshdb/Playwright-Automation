// Verifies category and subcategory requests update the visible product list.
import { test } from '@playwright/test';
import { login, stubFilteredCatalog } from '../../test-utilities/typescript/ecommerce-test-helpers';
import { POManager } from '../../page-objects/typescript/POManager';

test('filters products by category and subcategory', async ({ page }) => {
  await stubFilteredCatalog(page);
  await login(page);

  const dashboard = new POManager(page).getDashboardPage();
  const categoryResponse = page.waitForResponse((response) => (
    response.url().includes('/api/ecom/product/get-all-products')
    && JSON.parse(response.request().postData() || '{}').productCategory?.includes('electronics')
  ));
  await dashboard.filterByCategory('electronics');
  await categoryResponse;
  await dashboard.verifyFilteredProduct(/IPHONE 13 PRO/i);

  const subcategoryResponse = page.waitForResponse((response) => (
    response.url().includes('/api/ecom/product/get-all-products')
    && JSON.parse(response.request().postData() || '{}').productSubCategory?.includes('mobiles')
  ));
  await dashboard.filterBySubcategory('mobiles');
  await subcategoryResponse;
  await dashboard.verifyFilteredProduct(/IPHONE 13 PRO/i);
});
