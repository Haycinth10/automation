import { test as base, expect } from '@playwright/test';
import { DashboardPage } from '../../pages/dashboard.page';
import { LoginPage } from '../../pages/login.page';
import { RoutePlanningPage } from '../../pages/route-planning.page';
import { SettingsPage } from '../../pages/settings.page';
import { WasteDataPage } from '../../pages/waste-data.page';

type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  routePlanningPage: RoutePlanningPage;
  wasteDataPage: WasteDataPage;
  settingsPage: SettingsPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
  routePlanningPage: async ({ page }, use) => use(new RoutePlanningPage(page)),
  wasteDataPage: async ({ page }, use) => use(new WasteDataPage(page)),
  settingsPage: async ({ page }, use) => use(new SettingsPage(page)),
});

export { expect };