import type { Page } from '@playwright/test';
import { CartPage } from './Cart';
import { DashboardPage } from './Dashboardpage';
import { LoginPage } from './loginPage';
import { OrdersPage } from './OrdersPage';
import { ProductDetailsPage } from './ProductDetailsPage';
import { CheckoutPage } from './CheckoutPage';
import { AngularPracticePage } from './AngularPracticePage';
import { AutomationPracticePage } from './AutomationPracticePage';
import { LoginPracticePage } from './LoginPracticePage';
import { GooglePage } from './GooglePage';
import { ExcelUploadPage } from './ExcelUploadPage';

export class POManager {
    private readonly loginPage: LoginPage;
    private readonly dashboardPage: DashboardPage;
    private readonly cartPage: CartPage;
    private readonly ordersPage: OrdersPage;
    private readonly productDetailsPage: ProductDetailsPage;
    private readonly checkoutPage: CheckoutPage;
    private readonly angularPracticePage: AngularPracticePage;
    private readonly automationPracticePage: AutomationPracticePage;
    private readonly loginPracticePage: LoginPracticePage;
    private readonly googlePage: GooglePage;
    private readonly excelUploadPage: ExcelUploadPage;

    constructor(page: Page) {
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.cartPage = new CartPage(page);
        this.ordersPage = new OrdersPage(page);
        this.productDetailsPage = new ProductDetailsPage(page);
        this.checkoutPage = new CheckoutPage(page);
        this.angularPracticePage = new AngularPracticePage(page);
        this.automationPracticePage = new AutomationPracticePage(page);
        this.loginPracticePage = new LoginPracticePage(page);
        this.googlePage = new GooglePage(page);
        this.excelUploadPage = new ExcelUploadPage(page);
    }

    getLoginPage() {
        return this.loginPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }

    getCartPage() {
        return this.cartPage;
    }

    getOrdersPage(): OrdersPage { return this.ordersPage; }
    getProductDetailsPage(): ProductDetailsPage { return this.productDetailsPage; }
    getCheckoutPage(): CheckoutPage { return this.checkoutPage; }
    getAngularPracticePage(): AngularPracticePage { return this.angularPracticePage; }
    getAutomationPracticePage(): AutomationPracticePage { return this.automationPracticePage; }
    getLoginPracticePage(): LoginPracticePage { return this.loginPracticePage; }
    getGooglePage(): GooglePage { return this.googlePage; }
    getExcelUploadPage(): ExcelUploadPage { return this.excelUploadPage; }
}