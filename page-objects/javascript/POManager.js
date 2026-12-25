const { loginPage } = require('./loginPage.js');
const { Dashboardpage } = require('./Dashboardpage.js');
const { Cart } = require('./Cart.js');
const { OrdersPage } = require('./OrdersPage.js');
const { ProductDetailsPage } = require('./ProductDetailsPage.js');
const { CheckoutPage } = require('./CheckoutPage.js');
const { AngularPracticePage } = require('./AngularPracticePage.js');
const { AutomationPracticePage } = require('./AutomationPracticePage.js');
const { LoginPracticePage } = require('./LoginPracticePage.js');
const { GooglePage } = require('./GooglePage.js');
const { ExcelUploadPage } = require('./ExcelUploadPage.js');

class POManager {
  constructor(page) {
    this.LoginPage = new loginPage(page);
    this.DashboardPage = new Dashboardpage(page);
    this.CartPage = new Cart(page);
    this.OrdersPage = new OrdersPage(page);
    this.ProductDetailsPage = new ProductDetailsPage(page);
    this.CheckoutPage = new CheckoutPage(page);
    this.AngularPracticePage = new AngularPracticePage(page);
    this.AutomationPracticePage = new AutomationPracticePage(page);
    this.LoginPracticePage = new LoginPracticePage(page);
    this.GooglePage = new GooglePage(page);
    this.ExcelUploadPage = new ExcelUploadPage(page);
  }

  getLoginPage() {
    return this.LoginPage;
  }

  getDashboardPage() {
    return this.DashboardPage;
  }

  getCartPage() {
    return this.CartPage;
  }

  getOrdersPage() {
    return this.OrdersPage;
  }

  getProductDetailsPage() {
    return this.ProductDetailsPage;
  }

  getCheckoutPage() {
    return this.CheckoutPage;
  }

  getAngularPracticePage() {
    return this.AngularPracticePage;
  }

  getAutomationPracticePage() {
    return this.AutomationPracticePage;
  }

  getLoginPracticePage() {
    return this.LoginPracticePage;
  }

  getGooglePage() {
    return this.GooglePage;
  }

  getExcelUploadPage() {
    return this.ExcelUploadPage;
  }
}

module.exports = { POManager };