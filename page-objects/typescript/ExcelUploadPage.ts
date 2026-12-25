import type { Download, Page } from '@playwright/test';
export class ExcelUploadPage {
  constructor(private readonly page: Page) {}
  async goto(): Promise<void> { await this.page.goto('https://rahulshettyacademy.com/upload-download-test/index.html'); }
  async download(): Promise<Download> {
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.getByText('Download').click();
    return downloadPromise;
  }
  async upload(filePath: string): Promise<void> { await this.page.locator('#fileinput').setInputFiles(filePath); }
  async verifyUploadedValue(searchText: string, replaceText: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    const desiredRow = this.page.getByRole('row').filter({ hasText: searchText });
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(replaceText);
  }
}
