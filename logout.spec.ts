import { expect, test } from '../../fixtures';
import { env } from '../../../utils/env';
import { testTitle } from '../../../utils/test-ids';

// Runs in the unauthenticated project with a fresh browser context and its own
// login session. Logout revokes the server-side session token, so this test
// must never reuse the shared storage state used by the authenticated project.
test(
  testTitle('TC-06', 'Logout clears the session and protects the dashboard afterward'),
  async ({ page, loginPage, dashboardPage }) => {
    await loginPage.goto();
    await loginPage.login(env.testEmail, env.testPassword);
    await expect(page).toHaveURL(/\/dashboard/);
    await expect(dashboardPage.heading).toBeVisible();

    await dashboardPage.logout();
    await expect(page).toHaveURL(/\/login/);

    await dashboardPage.goto();
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.usernameInput).toBeVisible();
  }
);
