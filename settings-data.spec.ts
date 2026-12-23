import { expect, test } from '../../fixtures';
import { testTitle } from '../../../utils/test-ids';

test(
  testTitle('TC-26', 'Data Preferences shows data overview, export options, and clears-data dialog can be cancelled'),
  async ({ page, settingsPage }) => {
    await settingsPage.gotoDataPreferences();

    await expect(settingsPage.heading).toBeVisible();
    await expect(page.getByText('Export all data', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Delete all records', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Clear all my data', { exact: true }).first()).toBeVisible();

    await settingsPage.clickClearAllData();

    await expect(settingsPage.dialog).toBeVisible();
    await expect(settingsPage.dialog.getByText(/Clear all your EcoRoute data\?/)).toBeVisible();
    await expect(settingsPage.permanentlyClearButton).toBeDisabled();

    await settingsPage.dialogCancelButton.click();
    await expect(settingsPage.dialog).toBeHidden();
  }
);