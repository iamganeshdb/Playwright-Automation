import type { Page } from '@playwright/test';
export class GooglePage {
  private readonly name;
  private readonly email;
  private readonly checkbox;
  private readonly signIn;
  constructor(private readonly page: Page) {
    this.name = page.locator('#name');
    this.email = page.locator('#email');
    this.checkbox = page.getByRole('checkbox');
    this.signIn = page.locator('#otp-login-btn');
  }
  async goto(): Promise<void> { await this.page.goto('https://www.google.com/'); }
  async gotoOtpSignup(): Promise<void> { await this.page.goto('https://sso.teachable.com/secure/9521/identity/sign_up/otp?wizard_id=R9Sid7Bfn4bJnH1qv39bGondu2sXQQWFOGnUNrhvf_n4MYK9jlL8Kzw_XxKkHadNQKVkidvTI6sU_qL8L3yb2Q'); }
  async submitOtpNameEmail(name: string, email: string): Promise<void> {
    await this.name.fill(name);
    await this.email.fill(email);
  }
  async submitOtp(): Promise<void> {
    await this.checkbox.click();
    await this.signIn.click();
  }
  async verifyOtpButtonVisible(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.signIn).toBeVisible();
  }
}
