import { expect, test } from '../../fixtures';
import { testTitle } from '../../../utils/test-ids';

test(
  testTitle('TC-23', 'Settings redirects to the account tab and displays account details'),
  async ({ page, settingsPage }) => {
    await settingsPage.gotoAccount();

    await expect(page).toHaveURL(/\/settings\/account/);
    await expect(settingsPage.heading).toBeVisible();

    const visibleText = (text: string) => page.getByText(text, { exact: true }).filter({ visible: true }).first();
    await expect(visibleText('Account Information')).toBeVisible();
    await expect(visibleText('Full Name')).toBeVisible();
    await expect(visibleText('Email Address')).toBeVisible();
    await expect(visibleText('Username')).toBeVisible();
    await expect(visibleText('Role')).toBeVisible();
    await expect(visibleText('User')).toBeVisible();
  }
);

test(
  testTitle('TC-24', 'Edit profile opens with current values and can be cancelled without saving'),
  async ({ page, settingsPage }) => {
    await settingsPage.gotoAccount();
    await settingsPage.clickEditProfile();

    await expect(settingsPage.saveChangesButton).toBeVisible();
    await expect(settingsPage.saveChangesButton).toBeDisabled();

    const visibleInputs = page.locator('input:visible');
    await expect(visibleInputs).toHaveCount(3);
    for (let index = 0; index < 3; index += 1) {
      await expect(visibleInputs.nth(index)).toHaveValue(/\S+/);
    }

    await settingsPage.clickCancel();
    await expect(settingsPage.saveChangesButton).toBeHidden();
  }
);

test(
  testTitle('TC-27', 'Delete Account opens a confirmation with a password field and can be cancelled'),
  async ({ page, settingsPage }) => {
    await settingsPage.gotoAccount();
    await settingsPage.clickDeleteAccount();

    await expect(page.getByText(/This action cannot be undone\./)).toBeVisible();
    await expect(settingsPage.dialogPasswordInput).toBeVisible();

    await page.getByRole('button', { name: 'Cancel', exact: true }).first().click();
    await expect(page.getByText(/This action cannot be undone\./)).toBeHidden();
  }
);
