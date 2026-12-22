import { Page, Locator } from 'playwright';

export class OrangeHRMLoginPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly invalidCredentialsMessage: Locator;
    readonly requiredMessages: Locator;
    readonly dashboardHeading: Locator;

    constructor(page: Page) {

        this.page = page;

        // Login page locators
        this.username = page.locator('input[name="username"]');

        this.password = page.locator('input[name="password"]');

        this.loginButton = page.getByRole('button', {
            name: 'Login'
        });

        // Error message locators
        this.invalidCredentialsMessage =
            page.locator('.oxd-alert-content-text');

        this.requiredMessages =
            page.getByText('Required', { exact: true });

        // Dashboard locator
       this.dashboardHeading =
             page.locator('.oxd-topbar-header-breadcrumb-module');
    }

    async openLoginPage(): Promise<void> {

        await this.page.goto(
            'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );
    }

    async enterUsername(username: string): Promise<void> {

        await this.username.fill(username);
    }

    async enterPassword(password: string): Promise<void> {

        await this.password.fill(password);
    }

    async clickLogin(): Promise<void> {

        await this.loginButton.click();
    }

    async login(username: string, password: string): Promise<void> {

        await this.enterUsername(username);

        await this.enterPassword(password);

        await this.clickLogin();
    }

    async submitEmptyLoginForm(): Promise<void> {

        await this.clickLogin();
    }
}