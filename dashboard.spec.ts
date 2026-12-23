import { expect, test } from '../../fixtures';
import { testTitle } from '../../../utils/test-ids';

test(
  testTitle('TC-18', 'Dashboard renders summary cards, history controls, AI insight fallback, and collection map'),
  async ({ dashboardPage }) => {
    await dashboardPage.goto();

    await dashboardPage.expectSummaryShell();
    await expect(dashboardPage.previousWeekButton).toBeVisible();
    await expect(dashboardPage.nextWeekButton).toBeVisible();
    await expect(dashboardPage.insightFallback).toBeVisible();
    await expect(dashboardPage.collectionMapLabel).toBeVisible();
    await expect(dashboardPage.expandMapButton).toBeVisible();
  }
);
