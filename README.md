# EcoRoute Playwright E2E Automation Suite

An isolated Playwright + TypeScript end-to-end suite for **EcoRoute AI**
(`https://ecorouteai.com`), a municipal waste-collection planning and monitoring
application for Barangay Talamban, Cebu City.

- **34 distinct application test cases** (`TC-01` .. `TC-34`) plus **1 authentication setup test** (not counted toward the 34).
- Latest full rerun (`npm test`, 23 Dec 2026): **35 passed, 0 failed, 0 skipped** (34 application tests + 1 setup test), 1.0m. Earlier reruns: 55.0s; the original final run reported 1.2m.
- Stability verified (`npx playwright test --repeat-each=3 --retries=0`): **103 passed, 0 failed, 0 skipped** (102 application test executions + 1 setup execution, 4.8m); test code unchanged since that run.
- Editable deck regenerated with corrected mock-wording; final submission ZIP rebuilt and verified.
- Page Object Model, typed fixtures, accessible locators, web-first assertions, HTML report, and failure-only screenshots.
- Browser video is **disabled** (`video: 'off'`); no videos are recorded or included.

## Prerequisites

- Node.js 18+ (built and verified with **Node v22.20.0**, npm 10.9.3)
- Playwright Chromium browser (`npx playwright install chromium`)
- Network access to `https://ecorouteai.com`
- A valid test account for the live site

## Install

```powershell
npm install
npx playwright install chromium
Copy-Item .env.example .env
```

Edit `.env` locally and set real values:

| Variable | Required | Purpose |
|---|---|---|
| `BASE_URL` | Yes | Application URL (`https://ecorouteai.com`) |
| `TEST_EMAIL` | Yes | Test account username or email |
| `TEST_PASSWORD` | Yes | Test account password |
| `BROWSER_CHANNEL` | No | Explicit browser channel (blank = bundled Chromium) |
| `SLOW_MO` | No | Slow-motion delay in ms (default `0`) |

`utils/env.ts` loads `.env` from the project root and fails fast if a required
variable is missing or empty. `.env` is ignored by `.gitignore`; never commit it
or include it in any archive. `playwright/.auth/` (generated login state) is also
ignored and must never be shared.

## Run

```powershell
npm run typecheck          # TypeScript strict check (tsc --noEmit)
npm run verify:tests       # Test ID governance: count, uniqueness, sequence
npm run verify:matrix      # Cross-check docs/TEST_CASE_MATRIX.md against real test declarations
npx playwright test --list # Discovery: 35 tests (34 application + 1 setup)
npm test                   # Full suite; refreshes playwright-report/
npm run test:report        # Open the HTML report
```

Other scripts:

- `npm run test:headed` — run headed.
- `npm run test:ui` — Playwright UI mode.
- `npm run evidence` — capture the Playwright HTML report screenshots under `docs/evidence/` (requires a fresh `npm test` run).
- `npm run docs:pptx` — regenerate `EcoRoute_Playwright_System_Documentation.pptx` (requires `pptxgenjs`, installed as a dev dependency).

Run a subset:

```powershell
npx playwright test -g "TC-09"
npx playwright test --project=unauthenticated
npx playwright test --project=authenticated
```

## Reports and artifacts

| Path | Contents |
|---|---|
| `playwright-report/index.html` | HTML report from the latest completed run (list + HTML reporters). |
| `test-results/` | Failure screenshots and error contexts only (`screenshot: 'only-on-failure'`). |
| `playwright/.auth/state.json` | Generated storage state (HttpOnly cookie + localStorage); **secret**, local only. |
| `docs/evidence/` | Genuine evidence from the final run: report screenshots, command logs, evidence summary. |

`video: 'off'` is enforced in `playwright.config.ts`. No video files are created.

## Project structure

```text
playwright-ecoroute/
├── tests/
│   ├── auth/auth.setup.ts              # Login + save storage state (not counted)
│   ├── fixtures/index.ts               # Typed Page Object fixtures
│   └── e2e/
│       ├── auth/                       # TC-01..08, TC-34
│       ├── dashboard/                  # TC-18
│       ├── routes/                     # TC-09..12, TC-15..17
│       ├── booking-or-trips/           # TC-13, TC-14 (Collection Report actions)
│       └── profile-or-settings/        # TC-19..33 (waste data, settings, responsive, API errors)
├── pages/                              # BasePage, LoginPage, DashboardPage, RoutePlanningPage, WasteDataPage, SettingsPage
├── utils/                              # env, helpers, route-planning-mocks, test-ids
├── test-data/                          # deterministic inputs and mocked statuses
├── scripts/                            # verify-test-ids, verify-matrix, capture-evidence, generate-presentation
├── docs/                               # technical documentation, test matrix, evidence, reports
├── playwright.config.ts                # setup / unauthenticated / authenticated projects
├── package.json / package-lock.json
├── tsconfig.json
├── .gitignore / .env.example
└── EcoRoute_Playwright_System_Documentation.pptx
```

## Test organization and coverage

| Area | Spec file(s) | Tests | IDs |
|---|---|---|---|
| Authentication & session | `tests/e2e/auth/*.spec.ts` | 9 | TC-01..TC-08, TC-34 |
| Dashboard | `tests/e2e/dashboard/dashboard.spec.ts` | 1 | TC-18 |
| Route search & planning | `tests/e2e/routes/route-search.spec.ts`, `route-results.spec.ts` | 7 | TC-09..TC-12, TC-15..TC-17 |
| Route actions (Collection Report) | `tests/e2e/booking-or-trips/route-actions.spec.ts` | 2 | TC-13, TC-14 |
| Waste Data Analytics | `tests/e2e/profile-or-settings/waste-data.spec.ts` | 4 | TC-19..TC-22 |
| Settings (account/security/data) | `tests/e2e/profile-or-settings/settings-*.spec.ts` | 6 | TC-23..TC-28 |
| Responsive layout & API error resilience | `tests/e2e/profile-or-settings/responsive-and-errors.spec.ts` | 5 | TC-29..TC-33 |
| **Total application tests** | 13 spec files | **34** | |

Full matrix with exact titles, priorities, spec paths, and notes:
[`docs/TEST_CASE_MATRIX.md`](docs/TEST_CASE_MATRIX.md).

### Suggested assignment features that do not exist in EcoRoute

Eco scores, fastest/cheapest route options, passenger transport modes, and saved
trips are **not applicable**: the live application is a municipal waste-collection
planner with collection areas, trucks, operations, collection reports, and waste
data analytics. Those suggested features were not invented; supported equivalents
(route planning, operation states, Collection Report, history empty states, responsive
and error states) are covered instead. See [`docs/SYSTEM_OVERVIEW.md`](docs/SYSTEM_OVERVIEW.md).

Additional not-applicable / safety-limited scenarios: route metric values (distance/ETA), state persistence after reload, profile/preference save updates, and an explicit desktop viewport check. These are not automated because the test account has no operation history or routes for the current server date, saving would mutate production data, and desktop is the default viewport for all authenticated tests (mobile overflow is explicitly asserted in TC-29..TC-31). See the not-applicable section of `docs/TEST_CASE_MATRIX.md`.

## Safe-testing rules

- No destructive production actions: real Start Operation, Save Records, CSV import,
  CSV export, profile save, password change, Delete Account, and Clear all data are
  not executed. Dialogs are opened and cancelled or states are mocked at the browser
  level.
- Route mocks (`page.route`) simulate only deterministic error/completed/empty states
  inside the test browser. Every test that installs a route mock is identified in the
  matrix Notes column (only TC-12, TC-15, and TC-16 include the word "mocked" in
  their title); mocks are never claimed as proof of the real backend.
- No `page.waitForTimeout(...)` sleeps in specs or Page Objects.
- Tests share no mutable state. The logout test runs in a fresh unauthenticated
  context because logout revokes the server-side session token used by the shared
  authenticated storage state.

## Documentation

- [`docs/SYSTEM_OVERVIEW.md`](docs/SYSTEM_OVERVIEW.md) — application scope, boundaries, coverage.
- [`docs/APP_FEATURE_INVENTORY.md`](docs/APP_FEATURE_INVENTORY.md) — confirmed features, not-applicable suggestions, observed API boundary, and reference-repo review.
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — components, Page Objects, fixtures, projects, mocks.
- [`docs/DATABASE_AND_DATA_FLOW.md`](docs/DATABASE_AND_DATA_FLOW.md) — confirmed facts vs inferences vs unknowns.
- [`docs/CODE_GUIDE.md`](docs/CODE_GUIDE.md) — beginner-friendly code guide and extension checklist.
- [`docs/TEST_CASE_MATRIX.md`](docs/TEST_CASE_MATRIX.md) — verified 34-row matrix.
- [`docs/OPENCODE_BUILD_PROGRESS.md`](docs/OPENCODE_BUILD_PROGRESS.md) — historical checkpoint log.
- [`docs/KILO_BUILD_PROGRESS.md`](docs/KILO_BUILD_PROGRESS.md) — current Kilo session progress tracker.
- [`docs/MODEL_SWITCH_HANDOFF.md`](docs/MODEL_SWITCH_HANDOFF.md) — handoff summary and final state.
- [`docs/FINAL_SUBMISSION_REPORT.md`](docs/FINAL_SUBMISSION_REPORT.md) — final results, evidence, ZIP verification.
- `EcoRoute_Playwright_System_Documentation.pptx` — editable 16:9 system documentation deck.

## Notes and limitations

- The target is a live third-party website; availability, UI copy, and API behavior
  can change independently of this project.
- The inspected test account has no operation history, routes, or waste records for the
  current date. Populated route/history flows are not automated because that would
  require mutating production data.
- Direct database/backend access is not provided; see `docs/DATABASE_AND_DATA_FLOW.md`
  for confirmed browser-observable behavior and explicitly labelled unknowns.
- This workspace now has a local Git repository (initial commit created); no remote repository is configured. Add one with `git remote add origin <url>` if the assignment requires a repository link.


