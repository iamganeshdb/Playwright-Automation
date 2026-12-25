import type { Page } from '@playwright/test';

export class AutomationPracticePage {
  private readonly textField;
  constructor(private readonly page: Page) {
    this.textField = page.locator('#displayed-text');
  }
  async goto(): Promise<void> { await this.page.goto('https://rahulshettyacademy.com/Automationpractice/'); }
  async hideTextField(): Promise<void> { await this.page.locator('#hide-textbox').click(); }
  async confirmAndHover(): Promise<void> {
    this.page.once('dialog', (dialog) => { void dialog.accept().catch(() => {}); });
    await this.page.locator('#confirmbtn').click();
    await this.page.locator('#mousehover').hover();
  }
  async verifyTextVisible(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.textField).toBeVisible();
  }
  async verifyTextHidden(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.textField).toBeHidden();
  }
  async screenshotTextField(path: string): Promise<void> {
    await this.textField.screenshot({ path, animations: 'disabled', timeout: 5000 });
  }
  async screenshotPage(path: string): Promise<void> { await this.page.screenshot({ path }); }
}
