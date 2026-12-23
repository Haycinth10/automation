import { expect, test } from '../../fixtures';
import { testTitle } from '../../../utils/test-ids';

test(
  testTitle('TC-25', 'Security page shows the password form and validates an empty submission'),
  async ({ page, settingsPage }) => {
    await settingsPage.gotoSecurity();

    await expect(settingsPage.heading).toBeVisible();
    await expect(settingsPage.currentPasswordInput).toBeVisible();
    await expect(settingsPage.newPasswordInput).toBeVisible();
    await expect(settingsPage.confirmPasswordInput).toBeVisible();

    await settingsPage.submitEmptyPasswordChange();

    await expect(page).toHaveURL(/\/settings\/security/);
    await expect(settingsPage.passwordError).toBeVisible();
  }
);

test(
  testTitle('TC-28', 'Security page lists active sessions and logout options'),
  async ({ page, settingsPage }) => {
    await settingsPage.gotoSecurity();

    await expect(page.getByText(/Where You're Logged In/)).toBeVisible();
    await expect(page.getByText(/Active Now/).first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Log Out' }).first()).toBeVisible();
  }
);