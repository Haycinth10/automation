import { expect, test } from '../../fixtures';
import { mockRouteHistoryNotFound, mockRouteStatus } from '../../../utils/route-planning-mocks';
import { routePlanningCompletedStatus } from '../../../test-data/route-search.data';
import { testTitle } from '../../../utils/test-ids';

test(
  testTitle('TC-13', 'Collection Report opens and can be cancelled without saving records'),
  async ({ page, routePlanningPage }) => {
    await mockRouteStatus(page, routePlanningCompletedStatus.status, routePlanningCompletedStatus.hasWasteData);
    await mockRouteHistoryNotFound(page);
    await routePlanningPage.goto();
    await routePlanningPage.clickCollectionReport();

    await expect(routePlanningPage.dialog).toBeVisible();
    await expect(routePlanningPage.dialog.getByText(/COLLECTION RECORDS/)).toBeVisible();
    await expect(routePlanningPage.dialog.getByText(/No areas were found for this operation\./)).toBeVisible();

    await routePlanningPage.closeCollectionReportDialog();
    await expect(routePlanningPage.dialog).toBeHidden();
  }
);

test(
  testTitle('TC-14', 'Collection Report keeps Save Records disabled when no areas are assigned'),
  async ({ page, routePlanningPage }) => {
    await mockRouteStatus(page, routePlanningCompletedStatus.status, routePlanningCompletedStatus.hasWasteData);
    await mockRouteHistoryNotFound(page);
    await routePlanningPage.goto();
    await routePlanningPage.clickCollectionReport();

    await expect(routePlanningPage.dialog).toBeVisible();
    await expect(routePlanningPage.saveRecordsButton).toBeDisabled();
    await expect(routePlanningPage.noAreasMessage).toBeVisible();

    await routePlanningPage.closeCollectionReportDialog();
    await expect(routePlanningPage.dialog).toBeHidden();
  }
);