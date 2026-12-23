# Architecture — EcoRoute Playwright E2E Suite

## 1. High-level component diagram

```text
+--------------------------- Playwright Test Runner (Node.js) ---------------------------+
|                                                                                        |
|  playwright.config.ts                                                                  |
|    |- project: setup          (tests/auth/auth.setup.ts -> playwright/.auth/state.json) |
|    |- project: unauthenticated (login, login-validation, session, logout specs)       |
|    '- project: authenticated   (depends on setup; storageState = state.json)           |
|                                                                                        |
|  tests/fixtures/index.ts  --- extends base test with typed Page Object fixtures        |
|        |                                                                               |
|        +--> Page Objects (pages/)                                                      |
|        |      BasePage                                                  |
|        |        |- LoginPage        DashboardPage        RoutePlanningPage             |
|        |        '- WasteDataPage    SettingsPage                                       |
|        |                                                                               |
|        +--> Utilities (utils/)                                                         |
|        |      env.ts | helpers.ts | route-planning-mocks.ts | test-ids.ts              |
|        |                                                                               |
|        '- test-data/ (route-search.data.ts, invalid-inputs.data.ts)                    |
|                                                                                        |
|  Specs (tests/e2e/**/*.spec.ts)  -- assertions via Playwright expect                   |
+--------------------------------------------+-------------------------------------------+
                                             | drives
                                             v
                         Chromium browser contexts (isolated per test)
                           |- optional page.route() API mocks (browser only)
                           |- storageState cookies/localStorage (authenticated project)
                                             |
                                             v HTTPS
                         EcoRoute AI SPA  https://ecorouteai.com
                                             |
                                             v fetch/XHR /api/*
                         EcoRoute backend + data store (not directly accessible)
```

## 2. Playwright configuration (`playwright.config.ts`)

| Setting | Value | Why |
|---|---|---|
| `testDir` / `testMatch` | `./tests`, `/\.spec\.ts$/` | Only `*.spec.ts` are application tests. |
| `fullyParallel` | `true` | Independent tests can run in parallel. |
| `retries` | `0` | No retries masking flaky behavior. |
| `workers` | `2` locally (`1` in CI) | Keeps live-site load reasonable; parallel verified. |
| `timeout` / `expect.timeout` | `60_000` / `10_000` ms | Allows live site latency while keeping failures prompt. |
| `actionTimeout` / `navigationTimeout` | `15_000` / `30_000` ms | Explicit upper bounds; tests never call `waitForTimeout`. |
| `reporter` | `list` + `html` (`playwright-report`, `open: 'never'`) | Console output plus a clean HTML report. |
| `outputDir` | `test-results` | Failure screenshots/error contexts only. |
| `use.baseURL` | `env.baseUrl` from `.env` | All `page.goto('/path')` calls resolve to the live app. |
| `trace` | `on-first-retry` | With `retries: 0`, traces are not recorded on the normal path. |
| `screenshot` | `only-on-failure` | Failure evidence only; keeps artifacts clean. |
| `video` | `off` | Explicitly off — no video permission granted. |
| `locale` / `timezoneId` | `en-PH` / `Asia/Manila` | Matches the application's `Asia/Manila` system time. |

### Projects

1. **`setup`** — runs `tests/auth/auth.setup.ts` (`fullyParallel: false`, `workers: 1`).
   Logs in through the real `/login` page, verifies the dashboard heading, and writes
   `playwright/.auth/state.json`.
2. **`unauthenticated`** — `e2e/auth/(login|login-validation|session|logout).spec.ts`.
   Runs with a fresh browser context and **no** storage state. This includes logout,
   because logout revokes the server-side session token; running it in a fresh context
   prevents it from invalidating the shared authenticated session.
3. **`authenticated`** — depends on `setup`; ignores the four auth spec names; loads
   `storageState: playwright/.auth/state.json`. Covers the remaining 25 application
   tests.

`tests/auth/auth.setup.ts` is a setup test and is not counted toward the 34
application tests.

## 3. Page Object Model (`pages/`)

| Page Object | File | Responsibility |
|---|---|---|
| `BasePage` | `pages/base.page.ts` | Holds `page` and a generic `goto(path)` helper. |
| `LoginPage` | `pages/login.page.ts` | Username/password inputs by placeholder, `Log In` button, sign-up/forgot links, `login(email, password)` action. |
| `DashboardPage` | `pages/dashboard.page.ts` | Dashboard heading, logout, "Previous *" summary cards, history/insight headings, 7-day buttons, insight fallback, collection-map label and expand button; `expectSummaryShell()` composite assertion. |
| `RoutePlanningPage` | `pages/route-planning.page.ts` | Route Planning heading, date button (`/^Calendar [A-Z][a-z]+ \d{1,2}, \d{4}$/`), search box, operation buttons, summary labels, calendar popup hints, month navigation, available-day selection, Collection Report dialog locators. |
| `WasteDataPage` | `pages/waste-data.page.ts` | Waste Data heading, import/export buttons, area search, waste-type combobox, Import Data dialog and message locators. |
| `SettingsPage` | `pages/settings.page.ts` | Settings heading, account edit/delete controls, exact password placeholders, clear-data dialog and generic dialog helpers. |

Design rules followed: role/label/placeholder/text locators first; no deep CSS or
XPath chains; page actions return `Promise<void>`; assertions live in specs or small
composite helpers; no hardcoded sleeps.

## 4. Fixtures (`tests/fixtures/index.ts`)

```ts
type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  routePlanningPage: RoutePlanningPage;
  wasteDataPage: WasteDataPage;
  settingsPage: SettingsPage;
};

export const test = base.extend<Fixtures>({ ... });
export { expect };
```

Every page object is constructed lazily from the test's `page` and injected as a
fixture. Specs import `{ expect, test }` from `../../fixtures`, so setup is uniform
and test signatures stay readable (for example
`async ({ page, routePlanningPage }) => { ... }`).

## 5. Utilities and test data

| File | Purpose |
|---|---|
| `utils/env.ts` | Loads `.env` from the project root via `dotenv`; exports typed `baseUrl`, `testEmail`, `testPassword`; throws a clear error if any required variable is missing or empty. |
| `utils/test-ids.ts` | `testTitle(id, title)` returns `"TC-xx | title"`, keeping IDs visible in test titles and machine-verifiable. |
| `utils/helpers.ts` | `expectNoHorizontalOverflow(page)` compares `scrollWidth` and `clientWidth` with a 1px tolerance. |
| `utils/route-planning-mocks.ts` | `page.route` helpers: `mockRouteStatus` (200 status/hasWasteData), `mockRouteStatusError` (500), `mockRouteHistory`, `mockRouteHistoryNotFound` (404), `mockRouteHistoryServerError` (500), `mockDashboardApisFailure` (500 for `/api/ml/insights/**` and `/api/Waste**`). |
| `test-data/route-search.data.ts` | Non-matching search term, existing area name, empty/completed route planning status fixtures. |
| `test-data/invalid-inputs.data.ts` | Empty credentials, malformed email constant, invalid password literal (not a real credential). |
| `scripts/verify-test-ids.mjs` | Scans `tests/e2e/**/*.spec.ts` for `testTitle('TC-xx', ...)`; checks count ≥ 30, unique, sequential. |
| `scripts/verify-matrix.mjs` | Verifies `docs/TEST_CASE_MATRIX.md` rows against real spec declarations (ID, title, spec path). |

## 6. Authentication and storage-state flow

1. `setup` project opens `/login`.
2. `LoginPage.login(env.testEmail, env.testPassword)` fills the fields and clicks `Log In`.
3. The test waits for `/dashboard` and the visible `Dashboard` heading.
4. `page.context().storageState({ path: playwright/.auth/state.json })` writes cookies
   and localStorage. `playwright/.auth/` is listed in `.gitignore` and excluded from
   the final ZIP.
5. The `authenticated` project creates each test's browser context with that state.
   Each test still gets its own isolated context and page.

**Logout isolation discovery (fixed during rebuild):** In the original layout, the
logout spec ran inside the authenticated project and reused the shared storage state.
Because logout revokes the server-side session behind the `ecoroute_auth` cookie, the
parallel authenticated tests were redirected to `/login` and 24 tests failed. The
logout spec now runs in the fresh-context `unauthenticated` project: it logs in via
the UI, logs out, confirms the redirect to `/login`, then revisits `/dashboard` and
confirms the protected redirect again. The shared authenticated session remains valid
for the rest of the run.

## 7. Network mocking layer

`page.route(...)` intercepts requests **inside the test browser** before they reach
the network. It never touches the live backend. Used only for deterministic states:

| Mock helper | Intercepted pattern | Response | Tests |
|---|---|---|---|
| `mockRouteStatus` | `**/api/ml/routes/operation/status/**` | 200 `{ status, hasWasteData }` | TC-09, 10, 11, 12, 13, 14, 15, 17, 30 |
| `mockRouteStatusError` | `**/api/ml/routes/operation/status/**` | 500 JSON error | TC-16, 33 |
| `mockRouteHistory` / `...NotFound` / `...ServerError` | `**/api/ml/routes/history/**` | 404 / 500 JSON error | TC-13, 14, 15 |
| `mockDashboardApisFailure` | `**/api/ml/insights/**`, `**/api/Waste**` | 500 JSON error | TC-32 |

Every test that installs a route mock is identified in the matrix Notes column
(TC-09..TC-17, TC-30, TC-32, TC-33); only TC-12, TC-15, and TC-16 include the word
"mocked" in their title. Tests
without a mock helper exercise the live application, and mocked tests still render
and assert the real UI — only the intercepted API boundary state is simulated.

## 8. Execution lifecycle

1. Node loads `playwright.config.ts`, which imports `utils/env.ts` and validates `.env`.
2. Playwright discovers 35 tests (34 app + 1 setup) across 13 spec files + setup.
3. `setup` runs once (1 worker) and writes `playwright/.auth/state.json`.
4. `unauthenticated` (9 tests) runs in fresh contexts; one test (TC-06) logs out its own
   fresh session.
5. `authenticated` (25 tests) runs after `setup` using the saved storage state, up to
   2 workers in parallel.
6. Each test receives injected Page Object fixtures, performs actions, and uses
   web-first assertions with auto-waiting.
7. Result: `list` reporter output + HTML report in `playwright-report/`; on failure,
   screenshot + error context under `test-results/`.
8. Evidence capture serves the final HTML report locally and screenshots it into
   `docs/evidence/`.
