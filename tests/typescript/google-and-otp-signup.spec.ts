// Checks Google's page title and submits the Teachable OTP sign-up form.
import { expect, test } from '@playwright/test';
import { POManager } from '../../page-objects/typescript/POManager';

test('shows the Google homepage title', async ({ browser }) => {
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    await new POManager(page).getGooglePage().goto();
    await expect(page).toHaveTitle('Google');
  } finally {
    await context.close();
  }
});

test('submits the OTP sign-up form', async ({ page }) => {
  const google = new POManager(page).getGooglePage();
  await google.gotoOtpSignup();
  await google.submitOtpNameEmail('Ganesh', 'iamganeshdb@gmail.com');
  await google.submitOtp();
  await google.verifyOtpButtonVisible();
});
