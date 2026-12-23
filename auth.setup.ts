import fs from 'node:fs';
import path from 'node:path';
import { test as setup, expect } from '@playwright/test';
import { env } from '../../utils/env';
import { LoginPage } from '../../pages/login.page';

const authFile = path.resolve(process.cwd(), 'playwright/.auth/state.json');

setup('Auth setup (not counted): authenticate and save storage state', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(env.testEmail, env.testPassword);

  await expect(page).toHaveURL(/\/dashboard/);
  await expect(page.getByRole('heading', { name: 'Dashboard', exact: true }).first()).toBeVisible();

  fs.mkdirSync(path.dirname(authFile), { recursive: true });
  await page.context().storageState({ path: authFile });
});