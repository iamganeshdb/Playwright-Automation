// Exercises the practice page's visibility, dialog, and hover controls, then captures screenshots.
import { test } from '@playwright/test';
import { POManager } from '../../page-objects/typescript/POManager';

test('shows and hides the practice text field', async ({ page }) => {
  const practice = new POManager(page).getAutomationPracticePage();
  await practice.goto();
  await practice.verifyTextVisible();
  await practice.hideTextField();
  await practice.verifyTextHidden();

  page.once('dialog', (dialog) => dialog.accept());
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

