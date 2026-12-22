import {
    Before,
    After,
    setDefaultTimeout
} from '@cucumber/cucumber';

import { chromium } from 'playwright';

import { CustomWorld } from './custom-world';

import { OrangeHRMLoginPage } from '../pages/orangehrm-login.page';

setDefaultTimeout(30 * 1000);

// Before each OrangeHRM scenario
Before({ tags: '@orangehrm' }, async function (this: CustomWorld) {

    this.browser = await chromium.launch({
        headless: false,
        slowMo: 500
    });

    this.context = await this.browser.newContext();

    this.page = await this.context.newPage();

    this.loginPage = new OrangeHRMLoginPage(this.page);

});

// After each OrangeHRM scenario
After({ tags: '@orangehrm' }, async function (this: CustomWorld) {

    await this.context?.close();

    await this.browser?.close();

});