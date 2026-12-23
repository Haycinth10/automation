import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class SettingsPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { name: 'Settings', exact: true }).first();
  readonly editProfileButton = this.page.getByRole('button', { name: 'Edit profile', exact: true });
  readonly saveChangesButton = this.page.getByRole('button', { name: 'Save Changes', exact: true });
  readonly cancelButton = this.page.getByRole('button', { name: 'Cancel', exact: true }).first();
  readonly deleteAccountButton = this.page.getByRole('button', { name: 'Delete Account', exact: true }).first();
  readonly updatePasswordButton = this.page.getByRole('button', { name: 'Update Password', exact: true });
  readonly currentPasswordInput = this.page.getByPlaceholder('Enter your current password', { exact: true });
  readonly newPasswordInput = this.page.getByPlaceholder('Enter your new password', { exact: true });
  readonly confirmPasswordInput = this.page.getByPlaceholder('Confirm your new password', { exact: true });
  readonly passwordError = this.page.getByText('Please enter your current password.');
  readonly clearAllDataButton = this.page.getByRole('button', { name: 'Clear all my data', exact: true });
  readonly permanentlyClearButton = this.page.getByRole('button', { name: 'Permanently clear data', exact: true });
  readonly dialog = this.page.getByRole('dialog').first();
  readonly dialogCancelButton = this.dialog.getByRole('button', { name: 'Cancel', exact: true });
  readonly dialogPasswordInput = this.dialog.getByPlaceholder(/password/i).first();

  constructor(page: Page) {
    super(page);
  }

  async gotoAccount(): Promise<void> {
    await this.page.goto('/settings/account');
  }

  async gotoSecurity(): Promise<void> {
    await this.page.goto('/settings/security');
  }

  async gotoDataPreferences(): Promise<void> {
    await this.page.goto('/settings/data-preferences');
  }

  async clickEditProfile(): Promise<void> {
    await this.editProfileButton.click();
  }

  async clickCancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async clickDeleteAccount(): Promise<void> {
    await this.deleteAccountButton.click();
  }

  async clickClearAllData(): Promise<void> {
    await this.clearAllDataButton.click();
  }

  async submitEmptyPasswordChange(): Promise<void> {
    await this.updatePasswordButton.click();
  }

  async expectSaveChangesDisabled(): Promise<void> {
    await expect(this.saveChangesButton).toBeDisabled();
  }
}