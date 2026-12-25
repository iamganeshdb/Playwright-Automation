// Checks practice login form controls and reads contact information from a child window.
const { test, expect } = require('@playwright/test');
const { POManager } = require('../../page-objects/javascript/POManager');
 
 
 
 
test("validates the practice login form controls", async ({ page }) => {
    const practice = new POManager(page).getLoginPracticePage();
    await practice.goto();
    await practice.submitCredentials("rahulshettyacademy", "Learning@830$3mK2");
    await practice.chooseStudent();
    await practice.verifyAndToggleTerms();
});

 
test("reads contact details from the child window", async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const practice = new POManager(page).getLoginPracticePage();
    await practice.goto();
    const newPage = await practice.openContactWindow(context);
    const text = await practice.readContactText(newPage);
    if (!text) {
        throw new Error('The child window did not contain contact information.');
    }
    const mail = text.split("@")[1]?.split(" ")[0];
    if (!mail) {
        throw new Error('Could not extract a username from the child-window contact.');
    }
    await practice.enterChildWindowEmail(mail);
    await practice.verifyUsername(mail);
}
);