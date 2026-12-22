import {
    Given,
    When,
    Then
} from '@cucumber/cucumber';

import assert from 'node:assert/strict';

import { CustomWorld } from '../support/custom-world';


// GIVEN: Open OrangeHRM login page

Given(
    'user opens the OrangeHRM login page',
    async function (this: CustomWorld) {

        await this.loginPage.openLoginPage();

    }
);


// WHEN: Enter username and password

When(
    'user enters username {string} and password {string}',
    async function (
        this: CustomWorld,
        username: string,
        password: string
    ) {

        await this.loginPage.login(username, password);

    }
);


// WHEN: Submit empty login form

When(
    'user submits the login form without credentials',
    async function (this: CustomWorld) {

        await this.loginPage.submitEmptyLoginForm();

    }
);


// THEN: Verify successful login

Then(
    'user should be successfully logged in',
    async function (this: CustomWorld) {

        await this.page.waitForURL('**/dashboard/index');

        assert.ok(
            this.page.url().includes('/dashboard/index'),
            'User was not redirected to dashboard'
        );

    }
);


// AND: Verify dashboard

Then(
    'dashboard should be displayed',
    async function (this: CustomWorld) {

        await this.loginPage.dashboardHeading.waitFor({
            state: 'visible',
            timeout: 10000
        });

        assert.equal(
            await this.loginPage.dashboardHeading.isVisible(),
            true,
            'Dashboard heading is not visible'
        );
    }
);


// THEN: Verify invalid credentials

Then(
    'user should see the invalid credentials message',
    async function (this: CustomWorld) {

        await this.loginPage.invalidCredentialsMessage.waitFor({
            state: 'visible',
            timeout: 10000
        });

        assert.equal(
            await this.loginPage.invalidCredentialsMessage.textContent(),
            'Invalid credentials'
        );
    }
);


// AND: Verify user remains on login page

Then(
    'user should remain on the login page',
    async function (this: CustomWorld) {

        assert.ok(
            this.page.url().includes('/auth/login'),
            'User is not on the login page'
        );

    }
);


// THEN: Verify mandatory field validation

Then(
    'required validation messages should be displayed',
    async function (this: CustomWorld) {

        await this.loginPage.requiredMessages.first().waitFor({
            state: 'visible',
            timeout: 10000
        });

        const requiredCount =
            await this.loginPage.requiredMessages.count();

        assert.equal(
            requiredCount,
            2,
            'Required validation should appear for both fields'
        );
    }
);