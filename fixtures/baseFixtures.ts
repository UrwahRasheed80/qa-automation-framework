// fixtures/baseFixtures.ts
import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import testData from '../data/testData.json';
import { logger } from '../utils/logger';

type Fixtures = {
  authenticatedPage: Page;
};

export const test = base.extend<Fixtures>({
  authenticatedPage: async ({ page }, use) => {
    logger.info('Fixture: logging in before test...');
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testData.validUser.username, testData.validUser.password);
    await page.waitForTimeout(1000);
    await use(page);
    logger.info('Fixture: test finished, cleaning up.');
  },
});

export { expect } from '@playwright/test';