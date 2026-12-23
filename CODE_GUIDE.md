# Code Guide — EcoRoute Playwright Suite

A beginner-friendly walkthrough of how the project is organized and how to extend it.

## 1. Prerequisites and first run

1. Install Node.js 18+ (built and verified here with Node **v22.20.0**, npm 10.9.3).
2. In the project root:

```powershell
npm install
npx playwright install chromium
Copy-Item .env.example .env
# edit .env locally and fill real values (never commit or share it)
```

3. Verify and run:

```powershell
npm run typecheck
npm run verify:tests
npx playwright test --list
npm test
```

`.env` requires `BASE_URL`, `TEST_EMAIL`, and `TEST_PASSWORD`; `utils/env.ts` fails
fast with a clear message if any is missing. Optional `BROWSER_CHANNEL` and `SLOW_MO`
are documented in `.env.example`.

## 2. Directory map

```text
playwright-ecoroute/
├── tests/
│   ├── auth/auth.setup.ts              # login + save storage state (not counted)
│   ├── fixtures/index.ts               # typed Page Object fixtures
│   └── e2e/
│       ├── auth/                       # TC-01..08, TC-34
│       ├── dashboard/                  # TC-18
│       ├── routes/                     # TC-09..12, TC-15..17
│       ├── booking-or-trips/           # TC-13, TC-14 (Collection Report actions)
│       └── profile-or-settings/        # TC-19..33 (waste, settings, responsive/errors)
├── pages/                              # Page Objects (Base, Login, Dashboard, RoutePlanning, WasteData, Settings)
├── utils/                              # env, test-ids, helpers, route-planning-mocks
├── test-data/                          # route-search.data.ts, invalid-inputs.data.ts
├── scripts/                            # verify-test-ids.mjs, verify-matrix.mjs, capture-evidence.mjs, generate-presentation.mjs
├── docs/                               # technical docs, matrix, progress, evidence/
├── playwright.config.ts                # projects, timeouts, reporters, artifacts
├── package.json / package-lock.json
├── tsconfig.json
├── .gitignore / .env.example
├── README.md / AGENTS.md
└── EcoRoute_Playwright_System_Documentation.pptx
```

## 3. Key code patterns

### 3.1 Test title governance (`utils/test-ids.ts`)

```ts
export function testTitle(id: string, title: string): string {
  return `${id} | ${title}`;
}
```

Every application test wraps its title with `testTitle('TC-xx', '...')` so the ID
appears in Playwright output and is machine-verifiable. `scripts/verify-test-ids.mjs`
scans spec files, rejects duplicates, non-sequential IDs, and fewer than 30 tests.

### 3.2 Page Objects (`pages/`)

Example from `pages/login.page.ts`:

```ts
readonly usernameInput = this.page.getByPlaceholder('Enter your username');
readonly passwordInput = this.page.getByPlaceholder('Enter your password');
readonly loginButton = this.page.getByRole('button', { name: 'Log In', exact: true });

async login(email: string, password: string): Promise<void> {
  await this.usernameInput.fill(email);
  await this.passwordInput.fill(password);
  await this.loginButton.click();
}
```

Locators prefer roles, text, and placeholders. Recent fixes grounded in the real UI:

- `RoutePlanningPage.dateButton` matches `/^Calendar [A-Z][a-z]+ \d{1,2}, \d{4}$/`
  because the button's accessible name includes the calendar icon's alt text
  ("Calendar December 23, 2026").
- `RoutePlanningPage.selectDateHint` targets the calendar footer text "Select date";
  `selectAvailableDay(day)` clicks the enabled day button by role and name.
- `DashboardPage` uses the real labels "Previous Waste", "Previous Prediction",
  "Previous Routes", "Previous Vehicles".
- `SettingsPage` password inputs use exact placeholders ("Enter your current password",
  "Enter your new password", "Confirm your new password") to avoid substring
  collisions between the new/confirm fields.

### 3.3 Fixtures (`tests/fixtures/index.ts`)

```ts
type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  routePlanningPage: RoutePlanningPage;
  wasteDataPage: WasteDataPage;
  settingsPage: SettingsPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  // ...
});
export { expect };
```

Specs use `async ({ page, routePlanningPage }) => { ... }`; no manual `new` in specs.

### 3.4 Authentication setup and projects

`tests/auth/auth.setup.ts` logs in with env credentials, expects `/dashboard` and the
`Dashboard` heading, then writes `playwright/.auth/state.json`. `playwright.config.ts`
defines:

- `setup` — the setup test.
- `unauthenticated` — login, login-validation, session, **and logout** specs, no
  storage state.
- `authenticated` — depends on `setup`, ignores the auth specs, uses storage state.

Logout must stay in the unauthenticated project: it revokes the server-side session
token, which would otherwise log out every parallel authenticated test sharing the
saved state.

### 3.5 Deterministic route mocks (`utils/route-planning-mocks.ts`)

```ts
export async function mockRouteStatus(page: Page, status: Status, hasWasteData: boolean) {
  await page.route('**/api/ml/routes/operation/status/**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ status, hasWasteData }) })
  );
}
// plus mockRouteStatusError, mockRouteHistoryNotFound, mockRouteHistoryServerError,
// mockDashboardApisFailure
```

Mocks apply only in the test browser. Every test that installs a route mock is
identified in the matrix Notes column; only TC-12, TC-15, and TC-16 include the
word "mocked" in their title.
Do not use mocks as evidence that the real backend works.

### 3.6 Assertions and helpers

- Web-first assertions: `toBeVisible`, `toBeHidden`, `toBeEnabled`, `toBeDisabled`,
  `toHaveURL`, `toHaveValue`, `toHaveCount`, `toContainText`.
- `expectNoHorizontalOverflow(page)` checks `scrollWidth - clientWidth <= 1` for mobile tests.
- No `page.waitForTimeout(...)` anywhere in `tests/` or `pages/`.
- Each test uses its own browser context (Playwright default) and does not depend on
  another test's execution.

## 4. Adding a new test (safe checklist)

1. Pick the next free `TC-xx` ID (currently 35 would be next) and add an entry to
   `docs/TEST_CASE_MATRIX.md`.
2. Add locators/actions to the relevant Page Object, preferring accessible locators.
3. Create or extend a spec under the right `tests/e2e/` folder using:
   ```ts
   import { expect, test } from '../../fixtures';
   import { testTitle } from '../../../utils/test-ids';

   test(testTitle('TC-35', 'Short behavior-focused title'), async ({ page, settingsPage }) => {
     // navigate, act, assert
   });
   ```
4. Keep production safe: never click mutating confirm buttons (Start Operation, Save
   Records, Delete Account, Clear all data, Update Password, Save Changes); cancel
   dialogs or mock the boundary state.
5. Run `npm run typecheck`, `npm run verify:tests`, targeted `npx playwright test -g TC-35`,
   then the full suite, and refresh evidence/report.

## 5. Debugging tips

- Run one test: `npx playwright test -g "TC-09"`.
- Run by project: `npx playwright test --project=unauthenticated`.
- Failure artifacts: `test-results/<test>/test-failed-1.png` and `error-context.md`.
- View report: `npm run test:report` (or open `playwright-report/index.html` via serve).
- HTML report folder matches the latest completed full run; re-run `npm test` after any
  test/page change and re-capture `docs/evidence/` screenshots.
- `dotenv` tip lines in console output are informational; `.env` values are never printed.
