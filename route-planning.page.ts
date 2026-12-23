import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class RoutePlanningPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { name: 'Route Planning', exact: true });
  readonly dateButton = this.page.getByRole('button', { name: /^Calendar [A-Z][a-z]+ \d{1,2}, \d{4}$/ }).first();
  readonly searchInput = this.page.getByPlaceholder('Search route or area...');
  readonly startOperationButton = this.page.getByRole('button', { name: 'Start Operation', exact: true });
  readonly collectionReportButton = this.page.getByRole('button', { name: 'Collection Report', exact: true });
  readonly viewAllRoutesButton = this.page.getByRole('button', { name: 'View All Routes', exact: true });
  readonly operationCompletedButton = this.page.getByRole('button', { name: 'Operation Completed', exact: true });
  readonly noRoutesText = this.page.getByText('No routes found.', { exact: true });
  readonly activeRoutesLabel = this.page.getByText(/ACTIVE ROUTES/).first();
  readonly vehiclesDeployedLabel = this.page.getByText(/VEHICLES DEPLOYED/).first();
  readonly totalDistanceLabel = this.page.getByText(/TOTAL DISTANCE/).first();
  readonly selectDateHint = this.page.getByText('Select date', { exact: true });
  readonly nextMonthButton = this.page.getByRole('button', { name: '›', exact: true }).first();
  readonly previousMonthButton = this.page.getByRole('button', { name: '‹', exact: true }).first();
  readonly dialog = this.page.getByRole('dialog').first();
  readonly saveRecordsButton = this.page.getByRole('button', { name: 'Save Records', exact: true });
  readonly noAreasMessage = this.page.getByText(/No areas were found for this operation\./);
  readonly cancelButton = this.dialog.getByRole('button', { name: 'Cancel', exact: true });

  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await this.page.goto('/route-planning');
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
  }

  async openDatePicker(): Promise<void> {
    await this.dateButton.click();
  }

  async nextMonth(): Promise<void> {
    await this.nextMonthButton.click();
  }

  async previousMonth(): Promise<void> {
    await this.previousMonthButton.click();
  }

  async selectAvailableDay(day: number): Promise<void> {
    await this.page.getByRole('button', { name: String(day), exact: true, disabled: false }).first().click();
  }

  async clickCollectionReport(): Promise<void> {
    await this.collectionReportButton.click();
  }

  async closeCollectionReportDialog(): Promise<void> {
    await this.cancelButton.click();
  }

  async expectSaveRecordsDisabled(): Promise<void> {
    await expect(this.saveRecordsButton).toBeDisabled();
  }
}