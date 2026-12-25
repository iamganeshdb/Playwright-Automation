// Checks Google's page title and submits the Teachable OTP sign-up form.
const {test,expect}=require('@playwright/test');
const { POManager } = require('../../page-objects/javascript/POManager');

test('shows the Google homepage title',async ({browser})=>
{
const context=await browser.newContext();
const page= await context.newPage();
await new POManager(page).getGooglePage().goto();
await expect(page).toHaveTitle("Google");
});

test('submits the OTP sign-up form',async ({page})=>
{
const google = new POManager(page).getGooglePage();
await google.gotoOtpSignup();
page.route('**/*.{png,jpeg}',route=>route.abort());//Blocking the CSS files to speed up the test execution
await google.submitOtpNameEmail("Ganesh", "iamganeshdb@gmail.com");
await google.submitOtp();
await google.verifyOtpButtonVisible();

});