class ExcelUploadPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
  }

  async download() {
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.getByText('Download').click();
    return downloadPromise;
  }

  async upload(filePath) {
    await this.page.locator('#fileinput').setInputFiles(filePath);
  }

  async verifyUploadedValue(searchText, replaceText) {
    const { expect } = require('@playwright/test');
    const desiredRow = this.page.getByRole('row').filter({ hasText: searchText });
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(replaceText);
  }
}

module.exports = { ExcelUploadPage };
