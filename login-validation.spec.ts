import { expect, test } from '../../fixtures';
import { testTitle } from '../../../utils/test-ids';

test(
  testTitle('TC-07', 'Forgot password with an empty email shows a required-field error'),
  async ({ page }) => {
    await page.goto('/forgot-password');
    await page.getByRole('button', { name: /Send Reset Link/ }).click();

    await expect(page).toHaveURL(/\/forgot-password/);
    await expect(page.getByText(/Please enter your email address\./)).toBeVisible();
  }
);

test(
  testTitle('TC-08', 'Sign up with empty required fields shows the first validation error'),
  async ({ page }) => {
    await page.goto('/signup');
    await page.getByRole('button', { name: 'Sign Up', exact: true }).click();

    await expect(page).toHaveURL(/\/signup/);
    await expect(page.getByText(/Please enter your full name\./)).toBeVisible();
  }
);