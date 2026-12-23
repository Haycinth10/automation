import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  readonly usernameInput = this.page.getByPlaceholder('Enter your username');
  readonly passwordInput = this.page.getByPlaceholder('Enter your password');
  readonly loginButton = this.page.getByRole('button', { name: 'Log In', exact: true });
  readonly signupLink = this.page.getByRole('link', { name: 'Sign up' });
  readonly forgotPasswordLink = this.page.getByRole('link', { name: 'Forgot password?' });

  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.usernameInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}