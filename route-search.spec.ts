import { expect, test } from '../../fixtures';
import { mockRouteStatus } from '../../../utils/route-planning-mocks';
import { routePlanningEmptyStatus, routeSearchQueries } from '../../../test-data/route-search.data';
import { testTitle } from '../../../utils/test-ids';

test(
  testTitle('TC-09', 'Route planning shows the empty state and summary cards when no operation exists'),
  async ({ page, routePlanningPage }) => {
    await mockRouteStatus(page, routePlanningEmptyStatus.status, routePlanningEmptyStatus.hasWasteData);
    await routePlanningPage.goto();

    await expect(routePlanningPage.heading).toBeVisible();
    await expect(routePlanningPage.dateButton).toBeVisible();
    await expect(routePlanningPage.searchInput).toBeVisible();
    await expect(routePlanningPage.activeRoutesLabel).toBeVisible();
    await expect(routePlanningPage.vehiclesDeployedLabel).toBeVisible();
    await expect(routePlanningPage.totalDistanceLabel).toBeVisible();
    await expect(routePlanningPage.noRoutesText).toBeVisible();
    await expect(routePlanningPage.startOperationButton).toBeEnabled();
    await expect(routePlanningPage.collectionReportButton).toBeDisabled();
  }
);

test(
  testTitle('TC-10', 'Route planning search with a non-matching term keeps the empty state'),
  async ({ page, routePlanningPage }) => {
    await mockRouteStatus(page, routePlanningEmptyStatus.status, routePlanningEmptyStatus.hasWasteData);
    await routePlanningPage.goto();
    await routePlanningPage.search(routeSearchQueries.noMatch);

    await expect(routePlanningPage.searchInput).toHaveValue(routeSearchQueries.noMatch);
    await expect(routePlanningPage.noRoutesText).toBeVisible();
  }
);

test(
  testTitle('TC-11', 'Route planning date picker navigates months and selecting the available day closes it'),
  async ({ page, routePlanningPage }) => {
    await mockRouteStatus(page, routePlanningEmptyStatus.status, routePlanningEmptyStatus.hasWasteData);
    await routePlanningPage.goto();
    await routePlanningPage.openDatePicker();

    await expect(routePlanningPage.selectDateHint).toBeVisible();
    const displayedDate = new Date((await routePlanningPage.dateButton.innerText()).trim());
    const monthYear = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });
    const currentMonthLabel = monthYear.format(displayedDate);
    const nextMonthLabel = monthYear.format(
      new Date(displayedDate.getFullYear(), displayedDate.getMonth() + 1, 1)
    );
    await expect(page.getByText(currentMonthLabel, { exact: true })).toBeVisible();

    await routePlanningPage.nextMonth();
    await expect(page.getByText(nextMonthLabel, { exact: true })).toBeVisible();

    await routePlanningPage.previousMonth();
    await expect(page.getByText(currentMonthLabel, { exact: true })).toBeVisible();

    const availableDay = page
      .getByRole('button', { name: String(displayedDate.getDate()), exact: true, disabled: false })
      .first();
    await expect(availableDay).toBeEnabled();
    await routePlanningPage.selectAvailableDay(displayedDate.getDate());
    await expect(routePlanningPage.selectDateHint).toBeHidden();
  }
);