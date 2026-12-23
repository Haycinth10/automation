import { expect, test } from '../../fixtures';
import { expectNoHorizontalOverflow } from '../../../utils/helpers';
import {
  mockDashboardApisFailure,
  mockRouteStatus,
  mockRouteStatusError,
} from '../../../utils/route-planning-mocks';
import { routePlanningEmptyStatus } from '../../../test-data/route-search.data';
import { testTitle } from '../../../utils/test-ids';

test.describe('mobile viewports', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test(
    testTitle('TC-29', 'Mobile dashboard renders the header, summary cards, and logout without horizontal overflow'),
    async ({ page, dashboardPage }) => {
      await dashboardPage.goto();

      await expect(dashboardPage.heading).toBeVisible();
      await expect(dashboardPage.previousWasteCard).toBeVisible();
      await expect(dashboardPage.logoutButton).toBeVisible();
      await expectNoHorizontalOverflow(page);
    }
  );

  test(
    testTitle('TC-30', 'Mobile route planning renders the empty state and summary cards without horizontal overflow'),
    async ({ page, routePlanningPage }) => {
      await mockRouteStatus(page, routePlanningEmptyStatus.status, routePlanningEmptyStatus.hasWasteData);
      await routePlanningPage.goto();

      await expect(routePlanningPage.heading).toBeVisible();
      await expect(routePlanningPage.dateButton).toBeVisible();
      await expect(routePlanningPage.startOperationButton).toBeVisible();
      await expect(routePlanningPage.noRoutesText).toBeVisible();
      await expectNoHorizontalOverflow(page);
    }
  );

  test(
    testTitle('TC-31', 'Mobile waste data renders the heading and filters without horizontal overflow'),
    async ({ page, wasteDataPage }) => {
      await wasteDataPage.goto();

      await expect(wasteDataPage.heading).toBeVisible();
      await expect(wasteDataPage.importButton).toBeVisible();
      await expect(wasteDataPage.noHistoricalData).toBeVisible();
      await expectNoHorizontalOverflow(page);
    }
  );
});

test.describe('desktop API error resilience', () => {
  test(
    testTitle('TC-32', 'Dashboard with failed insights and waste APIs still renders its summary shell'),
    async ({ page, dashboardPage }) => {
      await mockDashboardApisFailure(page);
      await dashboardPage.goto();

      await expect(dashboardPage.heading).toBeVisible();
      await expect(dashboardPage.previousWasteCard).toBeVisible();
      await expect(page.getByText(/No Data/).first()).toBeVisible();
    }
  );

  test(
    testTitle('TC-33', 'Route planning with a failed status API still renders its empty state'),
    async ({ page, routePlanningPage }) => {
      await mockRouteStatusError(page);
      await routePlanningPage.goto();

      await expect(routePlanningPage.heading).toBeVisible();
      await expect(routePlanningPage.noRoutesText).toBeVisible();
    }
  );
});