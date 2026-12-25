const { expect } = require('@playwright/test');

class AngularPracticePage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://rahulshettyacademy.com/angularpractice/');
  }

  async submitForm(password) {
    await this.page.getByLabel('Check me out if you Love IceCreams!').check();
    await this.page.getByLabel('Employed').click();
    await this.page.getByLabel('Gender').selectOption('Female');
    await this.page.getByPlaceholder('Password').fill(password);
    await this.page.getByRole('button', { name: 'Submit' }).click();
  }

  async openShopAndAddProduct(productName) {
    await this.page.getByRole('link', { name: 'Shop' }).click();
    await this.page.locator('app-card').filter({ hasText: productName })
      .getByRole('button', { name: 'Add' }).click();
  }

  async verifySuccess() {
    await expect(this.page.getByText('Success! The Form has been submitted successfully!')).toBeVisible();
  }
}

module.exports = { AngularPracticePage };
