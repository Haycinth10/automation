import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class DashboardPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { name: 'Dashboard', exact: true });
  readonly logoutButton = this.page.getByRole('button', { name: /Logout/ });
  readonly previousWasteCard = this.page.getByText('Previous Waste', { exact: true });
  readonly previousPredictionCard = this.page.getByText('Previous Prediction', { exact: true });
  readonly previousRoutesCard = this.page.getByText('Previous Routes', { exact: true });
  readonly previousVehiclesCard = this.page.getByText('Previous Vehicles', { exact: true });
  readonly historyHeading = this.page.getByRole('heading', { name: 'Waste Collection History', exact: true });
  readonly insightHeading = this.page.getByRole('heading', { name: 'EcoRoute AI Insight', exact: true });
  readonly previousWeekButton = this.page.getByRole('button', { name: 'Previous 7 days', exact: true });
  readonly nextWeekButton = this.page.getByRole('button', { name: 'Next 7 days', exact: true });
  readonly insightFallback = this.page.getByText(
    'No prediction available yet. Upload waste collection data to generate your first AI insight.',
    { exact: true }
  );
  readonly collectionMapLabel = this.page.getByText('Collection Map', { exact: true });
  readonly expandMapButton = this.page.getByRole('button', { name: 'Expand map', exact: true });

  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await this.page.goto('/dashboard');
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }

  async expectSummaryShell(): Promise<void> {
    await expect(this.heading).toBeVisible();
    await expect(this.previousWasteCard).toBeVisible();
    await expect(this.previousPredictionCard).toBeVisible();
    await expect(this.previousRoutesCard).toBeVisible();
    await expect(this.previousVehiclesCard).toBeVisible();
    await expect(this.historyHeading).toBeVisible();
    await expect(this.insightHeading).toBeVisible();
  }
}
