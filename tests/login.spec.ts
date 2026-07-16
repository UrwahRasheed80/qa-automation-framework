import { test, expect } from '../fixtures/baseFixtures';
import { LoginPage } from '../pages/LoginPage';
import testData from '../data/testData.json';
import { logger } from '../utils/logger';

test.describe('Login', () => {

  test('successful login with valid credentials', async ({ page }) => {
    logger.step('Logging in with valid credentials');
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testData.validUser.username, testData.validUser.password);
    await page.waitForTimeout(1000);
    await loginPage.expectLoggedInAs(testData.validUser.username);
  });

  for (const invalidCase of testData.invalidLogins) {
    test(`login fails - ${invalidCase.case}`, async ({ page }) => {
      logger.step(`Attempting login: ${invalidCase.case}`);
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      loginPage.expectLoginAlert('User does not exist');
      await loginPage.login(invalidCase.username, invalidCase.password);
    });
  }

});