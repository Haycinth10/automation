import { expect, test } from '../../fixtures';
import { env } from '../../../utils/env';
import { invalidPassword } from '../../../test-data/invalid-inputs.data';
import { testTitle } from '../../../utils/test-ids';

test(
  testTitle('TC-01', 'Login succeeds with valid test credentials and opens the dashboard'),
  async ({ page, loginPage, dashboardPage }) => {
    await loginPage.goto();
    await loginPage.login(env.testEmail, env.testPassword);

    await expect(page).toHaveURL(/\/dashboard/);
    await expect(dashboardPage.heading).toBeVisible();
    await expect(dashboardPage.logoutButton).toBeVisible();
  }
);

test(
  testTitle('TC-02', 'Login rejects an invalid password with a validation error'),
  async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(env.testEmail, invalidPassword);

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByText(/Invalid username\/email or password\./)).toBeVisible();
  }
);

test(
  testTitle('TC-03', 'Login with empty username and password shows a required-field error'),
  async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login('', '');

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByText(/Please enter your username or email\./)).toBeVisible();
  }
);