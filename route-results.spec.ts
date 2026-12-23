import { expect, test } from '../../fixtures';
import {
  mockRouteHistoryServerError,
  mockRouteStatus,
  mockRouteStatusError,
} from '../../../utils/route-planning-mocks';
import { routePlanningCompletedStatus } from '../../../test-data/route-search.data';
import { testTitle } from '../../../utils/test-ids';

test(
  testTitle('TC-12', 'A mocked completed operation shows the Operation Completed state and enables Collection Report'),
  async ({ page, routePlanningPage }) => {
    await mockRouteStatus(page, routePlanningCompletedStatus.status, routePlanningCompletedStatus.hasWasteData);
    await routePlanningPage.goto();

    await expect(routePlanningPage.operationCompletedButton).toBeVisible();
    await expect(routePlanningPage.collectionReportButton).toBeEnabled();
    await expect(routePlanningPage.startOperationButton).toBeHidden();
  }
);

test(
  testTitle('TC-15', 'A mocked history server error degrades gracefully to the empty route state'),
  async ({ page, routePlanningPage }) => {
    await mockRouteStatus(page, routePlanningCompletedStatus.status, routePlanningCompletedStatus.hasWasteData);
    await mockRouteHistoryServerError(page);
    await routePlanningPage.goto();

    await expect(routePlanningPage.operationCompletedButton).toBeVisible();
    await expect(routePlanningPage.noRoutesText).toBeVisible();
  }
);

test(
  testTitle('TC-16', 'A mocked operation-status server error still renders the route planning shell'),
  async ({ page, routePlanningPage }) => {
    await mockRouteStatusError(page);
    await routePlanningPage.goto();

    await expect(routePlanningPage.heading).toBeVisible();
    await expect(routePlanningPage.dateButton).toBeVisible();
    await expect(routePlanningPage.noRoutesText).toBeVisible();
  }
);

test(
  testTitle('TC-17', 'A not-started operation with waste data shows Start Operation and no completed state'),
  async ({ page, routePlanningPage }) => {
    await mockRouteStatus(page, 'NotStarted', true);
    await routePlanningPage.goto();

    await expect(routePlanningPage.startOperationButton).toBeEnabled();
    await expect(routePlanningPage.operationCompletedButton).toBeHidden();
  }
);