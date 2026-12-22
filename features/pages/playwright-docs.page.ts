import { Locator, Page } from 'playwright';

export class PlaywrightDocsPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('https://playwright.dev/');
  }

  async followGetStartedLink(): Promise<void> {
    await this.page.getByRole('link', { name: 'Get started' }).click();
  }

  get installationHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Installation' });
  }
}
