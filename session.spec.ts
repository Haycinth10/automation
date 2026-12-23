import { expect, test } from '../../fixtures';
import { testTitle } from '../../../utils/test-ids';

test(
  testTitle('TC-04', 'Unauthenticated access to the dashboard redirects to the login page'),
  async ({ page }) => {
    await page.goto('/dashboard');

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByPlaceholder('Enter your username')).toBeVisible();
  }
);

test(
  testTitle('TC-05', 'Unauthenticated access to account settings redirects to the login page'),
  async ({ page }) => {
    await page.goto('/settings/account');

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByPlaceholder('Enter your username')).toBeVisible();
  }
);

test(
  testTitle('TC-34', 'Unauthenticated deep link to security settings redirects to login'),
  async ({ page }) => {
    await page.goto('/settings/security');

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByPlaceholder('Enter your username')).toBeVisible();
  }
);