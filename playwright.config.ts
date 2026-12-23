import { defineConfig } from '@playwright/test';
import path from 'node:path';
import { env } from './utils/env';

const authFile = path.resolve(process.cwd(), 'playwright/.auth/state.json');

export default defineConfig({
  testDir: './tests',
  testMatch: /\.spec\.ts$/,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.CI ? 1 : 2,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  outputDir: 'test-results',
  use: {
    baseURL: env.baseUrl,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'off',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    locale: 'en-PH',
    timezoneId: 'Asia/Manila',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
      fullyParallel: false,
      workers: 1,
    },
    {
      name: 'unauthenticated',
      testMatch: /e2e\/auth\/(login|login-validation|session|logout)\.spec\.ts$/,
      use: {
        video: 'off',
      },
    },
    {
      name: 'authenticated',
      dependencies: ['setup'],
      testIgnore: /e2e\/auth\/(login|login-validation|session|logout)\.spec\.ts$/,
      use: {
        storageState: authFile,
        video: 'off',
      },
    },
  ],
});