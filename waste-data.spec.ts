import { expect, test } from '../../fixtures';
import { routeSearchQueries } from '../../../test-data/route-search.data';
import { testTitle } from '../../../utils/test-ids';

test(
  testTitle('TC-19', 'Waste Data Analytics shows the area list, empty states, and table headers'),
  async ({ page, wasteDataPage }) => {
    await wasteDataPage.goto();

    await expect(wasteDataPage.heading).toBeVisible();
    await expect(wasteDataPage.noHistoricalData).toBeVisible();
    await expect(wasteDataPage.noRecordsMessage).toBeVisible();
    await expect(page.getByText('USC Talamban Campus').first()).toBeVisible();
    await expect(wasteDataPage.wasteTypeFilter).toBeVisible();
    await expect(wasteDataPage.areaSearch).toBeVisible();

    for (const header of ['Date', 'Collection Area', 'Waste Type', 'Weight', 'Status']) {
      await expect(page.getByText(header, { exact: true }).first()).toBeVisible();
    }
  }
);

test(
  testTitle('TC-20', 'Waste Data filter by Biodegradable applies the selection and keeps the empty result message'),
  async ({ wasteDataPage }) => {
    await wasteDataPage.goto();
    await wasteDataPage.filterWasteType('Biodegradable');

    await expect(wasteDataPage.wasteTypeFilter.getByRole('option', { selected: true })).toContainText('Biodegradable');
    await expect(wasteDataPage.noRecordsMessage).toBeVisible();
  }
);

test(
  testTitle('TC-21', 'Waste Data area search with a non-matching term keeps the empty result message'),
  async ({ wasteDataPage }) => {
    await wasteDataPage.goto();
    await wasteDataPage.searchArea(routeSearchQueries.noMatch);

    await expect(wasteDataPage.areaSearch).toHaveValue(routeSearchQueries.noMatch);
    await expect(wasteDataPage.noRecordsMessage).toBeVisible();
  }
);

test(
  testTitle('TC-22', 'Import Data opens the CSV upload modal and can be cancelled'),
  async ({ wasteDataPage }) => {
    await wasteDataPage.goto();
    await wasteDataPage.clickImport();

    await expect(wasteDataPage.dialog).toBeVisible();
    await expect(wasteDataPage.dialog.getByText('Import historical data')).toBeVisible();
    await expect(wasteDataPage.confirmImportButton).toBeDisabled();

    await wasteDataPage.closeImportDialog();
    await expect(wasteDataPage.dialog).toBeHidden();
  }
);
