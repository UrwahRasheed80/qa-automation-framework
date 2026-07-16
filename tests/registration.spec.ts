import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../pages/RegistrationPage';
import { logger } from '../utils/logger';

test.describe('Registration', () => {

  test('successful registration with a new unique username', async ({ page }) => {
    const uniqueUsername = `qa_user_${Date.now()}`;
    logger.step(`Registering new user: ${uniqueUsername}`);

    const registrationPage = new RegistrationPage(page);
    await registrationPage.goto();
    const message = await registrationPage.register(uniqueUsername, 'SecurePass123!');

    expect(message.toLowerCase()).toContain('successful');
  });

  test('registration fails when username already exists', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);
    await registrationPage.goto();
    const message = await registrationPage.register('test', 'SomePassword123!');

    expect(message.toLowerCase()).toContain('already exist');
  });

});