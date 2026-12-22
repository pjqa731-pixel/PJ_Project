import {
    World,
    IWorldOptions,
    setWorldConstructor
} from '@cucumber/cucumber';

import {
    Browser,
    BrowserContext,
    Page
} from 'playwright';

import { OrangeHRMLoginPage } from '../pages/orangehrm-login.page';

export class CustomWorld extends World {

    browser!: Browser;

    context!: BrowserContext;

    page!: Page;

    loginPage!: OrangeHRMLoginPage;

    constructor(options: IWorldOptions) {

        super(options);
    }
}

setWorldConstructor(CustomWorld);