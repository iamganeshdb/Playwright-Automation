class AutomationPracticePage {
  constructor(page) {
    this.page = page;
    this.textField = page.locator('#displayed-text');
  }

  async goto() {
    await this.page.goto('https://rahulshettyacademy.com/Automationpractice/');
  }

  async hideTextField() {
    await this.page.locator('#hide-textbox').click();
  }

  async confirmAndHover() {
    this.page.once('dialog', (dialog) => dialog.accept().catch(() => {}));
    await this.page.locator('#confirmbtn').click();
    await this.page.locator('#mousehover').hover();
  }

  async verifyTextVisible() {
    const { expect } = require('@playwright/test');
    await expect(this.textField).toBeVisible();
  }

  async verifyTextHidden() {
    const { expect } = require('@playwright/test');
    await expect(this.textField).toBeHidden();
  }

  async screenshotTextField(path) {
    await this.textField.screenshot({ path, animations: 'disabled', timeout: 5000 });
  }

  async screenshotPage(path) {
    await this.page.screenshot({ path });
  }
}

module.exports = { AutomationPracticePage };
