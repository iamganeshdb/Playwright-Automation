class LoginPracticePage {
  constructor(page) {
    this.page = page;
    this.documentLink = page.locator('[href*=documents-request]');
    this.role = page.locator('select.form-control');
    this.radio = page.locator('.radiotextsty');
    this.okay = page.locator('#okayBtn');
    this.terms = page.locator('#terms');
  }

  async goto() {
    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  }

  async submitCredentials(username, password) {
    await this.page.locator('#username').fill(username);
    await this.page.locator('#password').fill(password);
  }

  async openContactWindow(context) {
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      this.documentLink.click(),
    ]);
    return newPage;
  }

  async chooseStudent() {
    await this.role.selectOption('stud');
    await this.radio.last().click();
    await this.okay.click();
    await this.page.keyboard.press('Escape');
    await this.page.locator('#myModal').waitFor({ state: 'hidden', timeout: 5000 });
  }

  async verifyAndToggleTerms() {
    const { expect } = require('@playwright/test');
    await expect(this.radio.last()).toBeChecked();
    await this.terms.check();
    await this.terms.uncheck();
    await this.terms.check();
    await expect(this.terms).toBeChecked();
    await expect(this.documentLink).toHaveAttribute('class', 'blinkingText');
  }

  async enterChildWindowEmail(email) {
    await this.page.locator('#username').fill(email);
  }

  async readContactText(childPage) {
    return childPage.locator('.red').textContent();
  }

  async verifyUsername(email) {
    const { expect } = require('@playwright/test');
    await expect(this.page.locator('#username')).toHaveValue(email);
  }
}

module.exports = { LoginPracticePage };
