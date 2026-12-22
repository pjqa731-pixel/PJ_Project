import {
  After,
  AfterAll,
  BeforeAll,
  Given,
  setDefaultTimeout,
  Then,
  When,
} from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { Browser, BrowserContext, Page, chromium } from 'playwright';
import { PlaywrightDocsPage } from '../pages/playwright-docs.page';

let browser: Browser;
let context: BrowserContext;
let docsPage: PlaywrightDocsPage;

setDefaultTimeout(30_000);

BeforeAll(async () => {
  browser = await chromium.launch();
});

AfterAll(async () => {
  await browser.close();
});

After(async () => {
  await context?.close();
});

Given('I open the Playwright documentation', async () => {
  context = await browser.newContext();
  const page: Page = await context.newPage();
  docsPage = new PlaywrightDocsPage(page);
  await docsPage.open();
});

When('I follow the Get started link', async () => {
  await docsPage.followGetStartedLink();
});

Then('I should see the Installation heading', async () => {
  await expect(docsPage.installationHeading).toBeVisible();
});
