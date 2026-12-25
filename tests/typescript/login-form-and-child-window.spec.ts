// Checks practice login form controls and reads contact information from a child window.
import { test } from '@playwright/test';
import { POManager } from '../../page-objects/typescript/POManager';

test('validates the practice login form controls', async ({ page }) => {
  const practice = new POManager(page).getLoginPracticePage();
  await practice.goto();
  await practice.submitCredentials('rahulshettyacademy', 'Learning@830$3mK2');
  await practice.chooseStudent();
  await practice.verifyAndToggleTerms();
});

test('reads contact details from the child window', async ({ browser }) => {
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    const practice = new POManager(page).getLoginPracticePage();
    await practice.goto();
    const childPage = await practice.openContactWindow(context);
    const contactText = await practice.readContactText(childPage);
    if (!contactText) {
      throw new Error('The child window did not contain contact information.');
    }
    const username = contactText.split('@')[1]?.split(' ')[0];
    if (!username) {
      throw new Error('Could not extract a username from the child-window contact.');
    }

    await practice.enterChildWindowEmail(username);
    await practice.verifyUsername(username);
  } finally {
    await context.close();
  }
});
