class GooglePage {
  constructor(page) {
    this.page = page;
    this.name = page.locator('#name');
    this.email = page.locator('#email');
    this.checkbox = page.getByRole('checkbox');
    this.signIn = page.locator('#otp-login-btn');
  }

  async goto() {
    await this.page.goto('https://www.google.com/');
  }

  async gotoOtpSignup() {
    await this.page.goto('https://sso.teachable.com/secure/9521/identity/sign_up/otp?wizard_id=R9Sid7Bfn4bJnH1qv39bGondu2sXQQWFOGnUNrhvf_n4MYK9jlL8Kzw_XxKkHadNQKVkidvTI6sU_qL8L3yb2Q');
  }

  async submitOtpNameEmail(name, email) {
    await this.name.fill(name);
    await this.email.fill(email);
  }

  async submitOtp() {
    await this.checkbox.click();
    await this.signIn.click();
  }

  async verifyOtpButtonVisible() {
    const { expect } = require('@playwright/test');
    await expect(this.signIn).toBeVisible();
  }
}

module.exports = { GooglePage };
