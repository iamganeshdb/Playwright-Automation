// Rewrites an order-details request and verifies that unauthorized order access is rejected.
import { test } from '@playwright/test';
import { POManager } from '../../page-objects/typescript/POManager';

test("blocks access to another user's order details", async ({ page }) => {
  const po = new POManager(page);
  await po.getLoginPage().goto();
  await po.getLoginPage().validLogin('anshika@gmail.com', 'Iamking@000');
  await po.getOrdersPage().navigateToOrders();

  await page.route(
    'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*',
    (route) => route.continue({
      url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6',
    }),
  );
  await po.getOrdersPage().openFirstView();
  await po.getOrdersPage().verifyUnauthorizedMessage();
});
