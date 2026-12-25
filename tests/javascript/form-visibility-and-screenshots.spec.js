// Exercises the practice page's visibility, dialog, and hover controls, then captures screenshots.
const { expect, test } = require('@playwright/test');
const { POManager } = require('../../page-objects/javascript/POManager');

test('shows and hides the practice text field', async ({ page }) => {
  const practice = new POManager(page).getAutomationPracticePage();
  await practice.goto();
  await practice.verifyTextVisible();
  await practice.hideTextField();
  await practice.verifyTextHidden();

  await practice.confirmAndHover();
});

test('captures the practice field and page screenshots', async ({ page }) => {
  const practice = new POManager(page).getAutomationPracticePage();
  await practice.goto();
  await practice.verifyTextVisible();
  await practice.screenshotTextField('DisplayedText.png');
  await practice.hideTextField();
  await practice.screenshotPage('Screenshot.png');
});
