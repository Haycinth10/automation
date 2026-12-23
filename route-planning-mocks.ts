import { Page } from '@playwright/test';

type Status = 'NotStarted' | 'Completed';

export async function mockRouteStatus(page: Page, status: Status, hasWasteData: boolean): Promise<void> {
  await page.route('**/api/ml/routes/operation/status/**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ status, hasWasteData }),
    })
  );
}

export async function mockRouteStatusError(page: Page): Promise<void> {
  await page.route('**/api/ml/routes/operation/status/**', (route) =>
    route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Internal server error' }),
    })
  );
}

export async function mockRouteHistory(page: Page, status: number, body: unknown): Promise<void> {
  await page.route('**/api/ml/routes/history/**', (route) =>
    route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify(body),
    })
  );
}

export async function mockRouteHistoryNotFound(page: Page): Promise<void> {
  await mockRouteHistory(page, 404, { message: 'No operation history exists for this date.' });
}

export async function mockRouteHistoryServerError(page: Page): Promise<void> {
  await mockRouteHistory(page, 500, { message: 'Internal server error' });
}

export async function mockDashboardApisFailure(page: Page): Promise<void> {
  await page.route('**/api/ml/insights/**', (route) =>
    route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ message: 'Internal server error' }) })
  );
  await page.route('**/api/Waste**', (route) =>
    route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ message: 'Internal server error' }) })
  );
}