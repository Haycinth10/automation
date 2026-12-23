import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class WasteDataPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { name: 'Waste Data Analytics', exact: true });
  readonly importButton = this.page.getByRole('button', { name: 'Import Data', exact: true });
  readonly exportButton = this.page.getByRole('button', { name: 'Export CSV', exact: true });
  readonly areaSearch = this.page.getByPlaceholder('Search area...');
  readonly wasteTypeFilter = this.page.getByRole('combobox');
  readonly dialog = this.page.getByRole('dialog').first();
  readonly confirmImportButton = this.page.getByRole('button', { name: 'Confirm Import', exact: true });
  readonly cancelButton = this.dialog.getByRole('button', { name: 'Cancel', exact: true });
  readonly noRecordsMessage = this.page.getByText(/No matching waste collection records/);
  readonly noHistoricalData = this.page.getByText('No historical waste data', { exact: true });
  readonly areasHeading = this.page.getByText(/Areas with Records/i).first();

  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await this.page.goto('/waste-data');
  }

  async searchArea(term: string): Promise<void> {
    await this.areaSearch.fill(term);
  }

  async filterWasteType(label: string): Promise<void> {
    await this.wasteTypeFilter.selectOption({ label });
  }

  async clickImport(): Promise<void> {
    await this.importButton.click();
  }

  async closeImportDialog(): Promise<void> {
    await this.cancelButton.click();
  }
}