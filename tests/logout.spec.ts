import { test } from '../fixtures/baseFixtures';
import { BasePage } from '../pages/BasePage';
import { logger } from '../utils/logger';

test.describe('Logout', () => {

  test('user can log out successfully', async ({ authenticatedPage }) => {
    logger.step('Logging out');
    const basePage = new BasePage(authenticatedPage);
    await basePage.logout();
    await basePage.expectLoggedOut();
  });

});