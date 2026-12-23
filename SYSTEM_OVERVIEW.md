# System Overview — EcoRoute Playwright E2E Suite

## 1. What EcoRoute is (confirmed from the live application)

**EcoRoute AI** (`https://ecorouteai.com`) is a web application for waste-collection
planning and monitoring in **Barangay Talamban, Cebu City**. The site is branded
"EcoRoute AI — The Developers Company". The inspected build is an operations
dashboard for a local government / collection team, not a passenger trip planner.

Confirmed user-facing areas (inspected on 2026-12-23 with the provided dummy account):

| Area | Route(s) | Confirmed capabilities |
|---|---|---|
| Authentication | `/login`, `/signup`, `/forgot-password` | Login with username/email + password, show/hide password, "Remember me", sign-up form, forgot-password form, validation messages, logout. |
| Dashboard | `/dashboard` | Summary cards labelled "Previous Waste", "Previous Prediction", "Previous Routes", "Previous Vehicles"; Waste Collection History panel with 7-day previous/next controls; "EcoRoute AI Insight" panel (empty-state fallback); Collection Map with expand button. |
| Waste Data Analytics | `/waste-data` | 17 predefined collection areas, date-range/area controls, Import Data modal (CSV upload), Export CSV, waste-type filter (All, Biodegradable, Non biodegradable, Mixed), area search, recent waste collections list with empty state. |
| Route Planning | `/route-planning` | Date selector (calendar popup with month navigation; only the current available date enabled), operation status ("Start Operation" when not started / "Operation Completed" when completed), Start Operation, Collection Report, View Areas, View Trucks, View All Routes, route search input, summary metrics (ACTIVE ROUTES, VEHICLES DEPLOYED, TOTAL DISTANCE, COLLECTION WINDOW), route table with empty state, map legend. |
| Settings | `/settings` → `/settings/account`, `/settings/security`, `/settings/data-preferences` | Account details, Edit profile form (Save Changes disabled until edits), Delete Account confirmation with password, security/password change form with validation, active-session list with Log Out buttons, data overview/export, delete-records controls, "Clear all my data" confirmation with password and disabled confirm button. |
| Placeholders | Sidebar | "Monitoring (Soon)" and "Reports (Soon)" are labelled as not yet available. |

> The application is a third-party live site. Its content, data, and availability
> can change independently of this project.

## 2. Project mission

Build a maintainable, isolated Playwright end-to-end suite in TypeScript/Node.js
that validates real EcoRoute user-facing behavior with **at least 30 distinct
application test cases**. The final package includes the source, documentation,
an accurate test case matrix, an editable PowerPoint, genuine execution evidence,
and a verified submission ZIP.

## 3. Scope and automation boundaries

### In scope (automated and verified)
- **Authentication and session handling** — valid/invalid/empty login, sign-up
  and forgot-password validation, protected-route redirects, logout revocation.
- **Dashboard** — live summary shell, history controls, AI insight fallback,
  collection map controls; mobile layout; degraded API behavior via route mocks.
- **Route planning** — empty state, search filtering, date-picker month
  navigation and date selection, operation-status states (NotStarted/Completed),
  Collection Report dialog behavior, and graceful handling of mocked 500 errors.
- **Waste Data Analytics** — area list, empty states, column headers, type
  filter, area search, Import Data modal.
- **Settings** — account details, edit-profile modal, password form validation,
  active sessions, data preferences, clear-data and delete-account confirmations
  (all cancelled without mutation).
- **Responsive layout** — 390×844 mobile viewport checks for dashboard, route
  planning, and waste data with horizontal-overflow assertions.

### Out of scope / deliberately avoided
- **Destructive production actions**: no real Start Operation, Save Records,
  Import Data upload, Export download, profile changes, password changes,
  Delete Account, or Clear all data. Tests open dialogs and cancel them, or use
  route mocks for states that would otherwise require mutating live data.
- **Direct database access**: none is provided or attempted. See
  `docs/DATABASE_AND_DATA_FLOW.md`.
- **Video recording**: disabled (`video: 'off'`) and not produced; explicit user
  permission was never granted.
- **Non-existent suggested features**: see the table below.

### Assignment suggested-coverage mapping (what actually exists)

| Suggested example | Status in real EcoRoute | How this project handles it |
|---|---|---|
| Eco scores | **Not applicable** — no eco-score concept is exposed in the UI or observed APIs. | Documented as not applicable; not invented. |
| Fastest / cheapest route options | **Not applicable** — EcoRoute optimizes municipal waste-collection routes; there is no fastest/cheapest passenger choice. | Not invented. Route planning states are tested instead. |
| Transport modes | **Not applicable** — no passenger transport modes; the app manages collection areas and trucks. | Not invented. |
| Saved trips | **Not applicable** — there is no saved-trip feature. | Not invented. |
| History | **Partially present** — Waste Collection History panel, route operation history dates, and View All Routes exist. The live dummy account has no operation history for the inspected date (API returns 404). | Empty-state and history controls are tested (TC-18, TC-12, TC-15, TC-16); populated history is not fabricated. |
| Profile / account settings | **Present** — account, security, data preferences. | Covered by TC-23 to TC-28. |
| Route actions | **Present as municipal operations** — Start Operation, Operation Completed, Collection Report, View Areas/Trucks/Routes. | Safe/non-mutating states and Collection Report dialog covered (TC-12 to TC-17, TC-13/14). Starting a real operation is avoided as destructive production mutation. |
| Responsive / error states | **Present** — responsive layout and API error rendering. | Covered by TC-29 to TC-33 using mocks for failures. |

## 4. Test suite at a glance

- **34 application test cases** (`TC-01`..`TC-34`) + **1 authentication setup test**
  (not counted toward the minimum).
- **13 spec files**, plus `tests/auth/auth.setup.ts` and `tests/fixtures/index.ts`.
- Test distribution:

| Module | Spec file(s) | Tests |
|---|---|---|
| Authentication & session | `tests/e2e/auth/*.spec.ts` (4 files) | 9 |
| Dashboard | `tests/e2e/dashboard/dashboard.spec.ts` | 1 |
| Route search & planning | `tests/e2e/routes/route-search.spec.ts`, `route-results.spec.ts` | 7 |
| Route actions (Collection Report) | `tests/e2e/booking-or-trips/route-actions.spec.ts` | 2 |
| Waste Data Analytics | `tests/e2e/profile-or-settings/waste-data.spec.ts` | 4 |
| Settings (account, security, data) | `tests/e2e/profile-or-settings/settings-*.spec.ts` | 6 |
| Responsive layout & API error resilience | `tests/e2e/profile-or-settings/responsive-and-errors.spec.ts` | 5 |
| **Total** | | **34** |

See `docs/TEST_CASE_MATRIX.md` for every test's ID, exact title, module, priority,
and spec path.

## 5. Key verified boundaries and limitations

1. **Live external site dependency** — the suite logs into `https://ecorouteai.com`
   with credentials supplied locally in `.env`. Network availability, site updates,
   or account lockouts can affect execution.
2. **Account state is empty for operations/waste** — the inspected account had no
   operation history, no waste records, and no completed routes for the current
   date. Tests assert these real empty states and use route mocks only for
   deterministic server-error and completed-operation boundary scenarios.
3. **No populated-route or history detail tests** — populated route rows,
   route-detail navigation, and real Collection Report saving would require
   creating/completing a real operation, which was deliberately avoided.
4. **Mocked responses are not backend proof** — tests that mock API responses
   (errors, completed operation, empty state) validate UI behavior and resilience
   only. The matrix Notes column identifies every mocked test; only TC-12, TC-15,
   and TC-16 include the word "mocked" in their title.
5. **Observability limit** — route start/complete responses and database details
   are not accessible without mutating production data; only browser-visible
   requests/responses and UI behavior are documented.

## 6. Reference repository review

`https://github.com/deanbarquio/playwright-automation` was reviewed as the required
implementation reference. It is a guided Playwright + TypeScript outline that uses:

- Page objects for locators/actions and specs for assertions.
- Accessible locators first, with CSS only as a fallback.
- Web-first assertions and no fixed `page.waitForTimeout(...)` sleeps.
- Independent tests, a login setup project, and separate public/app projects.
- Credentials in a git-ignored `.env`/`.env.test`, never committed.
- A `blockWrites` pattern for forms that would otherwise change real data.

The EcoRoute suite adopts these habits: Page Objects and typed fixtures, setup and
unauthenticated/authenticated projects, no sleeps, independent tests, safe
read-only/cancelled flows, and `.env`-based credentials. It adds browser-only
`page.route` mocks for deterministic boundary states that the inspected account
cannot safely reach, clearly flagged in the test matrix.

## 7. Related documents

- `README.md` — quick start, commands, project structure.
- `docs/APP_FEATURE_INVENTORY.md` — confirmed features, not-applicable suggestions, API boundary, and reference-repo review.
- `docs/ARCHITECTURE.md` — components, fixtures, Page Objects, execution flow.
- `docs/DATABASE_AND_DATA_FLOW.md` — observable API/data flow and unknowns.
- `docs/CODE_GUIDE.md` — beginner-friendly code walkthrough.
- `docs/TEST_CASE_MATRIX.md` — full 34-row matrix.
- `docs/OPENCODE_BUILD_PROGRESS.md` — historical checkpoint log.
- `docs/KILO_BUILD_PROGRESS.md` — current Kilo session progress tracker.
- `docs/MODEL_SWITCH_HANDOFF.md` — model handoff state.
- `docs/FINAL_SUBMISSION_REPORT.md` — final results and verification.
