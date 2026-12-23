# EcoRoute Application Feature Inventory

- **Application:** EcoRoute AI — `https://ecorouteai.com`
- **Business context:** Municipal waste-collection planning and monitoring for
  Barangay Talamban, Cebu City.
- **Inventory date:** 23 December 2026
- **Basis:** Live inspection with the provided local test account plus the passing
  Playwright suite and the observed browser/API behavior recorded in the project
  docs. The account was read-only for these checks; no records were created,
  completed, exported, imported, or deleted.
- **Credential note:** This file intentionally contains no credentials, session
  tokens, cookies, or account email values. The dummy account exists only in the
  local, git-ignored `.env`.

## 1. Confirmed user-facing areas

### Authentication and session handling

| Area | Confirmed behavior | Evidence |
|---|---|---|
| Login | Email/username plus password; show/hide password; Remember me; validation messages; successful login opens the dashboard. | `tests/e2e/auth/login.spec.ts`, `login-validation.spec.ts` |
| Sign up | Form with required fields and client/server-side validation; empty required fields show the first validation error. | `tests/e2e/auth/login-validation.spec.ts` |
| Forgot password | Form renders; empty email shows a required-field error. | `tests/e2e/auth/login-validation.spec.ts` |
| Logout | Clears the session; protected dashboard remains protected afterward. | `tests/e2e/auth/logout.spec.ts` |
| Protected routes | Unauthenticated access to `/dashboard` and `/settings/account` redirects to login; an unauthenticated deep link to security settings also redirects. | `tests/e2e/auth/session.spec.ts` |
| Forgot-password/signup pages | Present and reachable from the login flow. | Live inspection and spec coverage |

### Dashboard

| Area | Confirmed behavior | Evidence |
|---|---|---|
| Summary cards | "Previous Waste", "Previous Prediction", "Previous Routes", and "Previous Vehicles" cards render. | `tests/e2e/dashboard/dashboard.spec.ts` (TC-18) |
| Waste collection history | History panel with previous/next 7-day controls; empty-state handling is observable. | `tests/e2e/dashboard/dashboard.spec.ts` |
| AI insight panel | "EcoRoute AI Insight" fallback/empty state renders when no insight data is available. | `tests/e2e/dashboard/dashboard.spec.ts` |
| Collection map | Map container with an expand control. | `tests/e2e/dashboard/dashboard.spec.ts` |
| Responsive | Mobile dashboard keeps header, summary cards, and logout and has no horizontal overflow. | `tests/e2e/profile-or-settings/responsive-and-errors.spec.ts` (TC-29) |
| Error resilience | Failed insights and waste APIs still render the dashboard summary shell. | `tests/e2e/profile-or-settings/responsive-and-errors.spec.ts` (TC-32) |

### Waste Data Analytics

| Area | Confirmed behavior | Evidence |
|---|---|---|
| Area list | 17 predefined waste areas are listed; table headers and empty states are present. | `tests/e2e/profile-or-settings/waste-data.spec.ts` (TC-19) |
| Waste-type filter | Selecting "Biodegradable" applies the filter and keeps the empty-result message when no rows match. | `waste-data.spec.ts` (TC-20) |
| Area search | A non-matching search term keeps the empty-result message. | `waste-data.spec.ts` (TC-21) |
| Import Data | CSV upload modal opens and can be cancelled without uploading. | `waste-data.spec.ts` (TC-22) |
| Export CSV | Export control is present; the test does not execute a real export. | Live inspection; `waste-data.spec.ts` |
| Responsive | Mobile waste data keeps the heading and filters and has no horizontal overflow. | `responsive-and-errors.spec.ts` (TC-31) |

### Route Planning and Collection Report

| Area | Confirmed behavior | Evidence |
|---|---|---|
| Route planning shell | Date picker with month navigation and one available day (current server date); route search; summary cards; empty-state text. | `tests/e2e/routes/route-search.spec.ts` (TC-09..TC-11) |
| Operation states | The account currently has a `NotStarted` operation with no waste data. `Completed` is exercised only with a browser mock; `Start Operation` is visible when not started. | `tests/e2e/routes/route-results.spec.ts` (TC-12, TC-17) |
| Collection Report | Dialog opens for a completed operation, can be cancelled, and Save Records stays disabled when no areas are assigned. No records are saved. | `tests/e2e/booking-or-trips/route-actions.spec.ts` (TC-13, TC-14) |
| Error handling | A history 500 degrades to the empty route state; a failed operation-status API still renders the planning shell. | `tests/e2e/routes/route-results.spec.ts` (TC-15, TC-16), `responsive-and-errors.spec.ts` (TC-33) |
| Mocked completed state | A mocked `Completed` status enables Collection Report; the mocked history 404 shows the empty state. | `route-results.spec.ts` (TC-12) |
| Mobile | Mobile route planning keeps the empty state and summary cards and has no horizontal overflow. | `responsive-and-errors.spec.ts` (TC-30) |

### Account, settings, and data preferences

| Area | Confirmed behavior | Evidence |
|---|---|---|
| Account | Settings redirects to the account tab and displays account details. | `tests/e2e/profile-or-settings/settings-account.spec.ts` (TC-23) |
| Edit profile | Edit profile opens with current values; inputs are non-empty, Save is disabled, and the dialog can be cancelled without saving. | `settings-account.spec.ts` (TC-24) |
| Delete Account | Confirmation opens with a password field and can be cancelled. | `settings-account.spec.ts` (TC-27) |
| Security | Password form renders and validates an empty submission without changing a password; active sessions and logout options are listed. | `settings-security.spec.ts` (TC-25, TC-28) |
| Data Preferences | Data overview, export options, and a clears-data confirmation that can be cancelled. | `settings-data.spec.ts` (TC-26) |
| Placeholders | "Monitoring (Soon)" and "Reports (Soon)" are visibly unavailable. | Live inspection; docs |

## 2. Suggested features that are not applicable

| Suggested feature | Exists in the real UI? | Why it is not applicable / how covered |
|---|---|---|
| Eco Score | No | No eco-score metric, badge, or calculation is visible. Documented as not applicable; the suite covers the real dashboard/history/route states instead. |
| Fastest/cheapest route options | No | Route planning shows one planning flow, not a mode comparison with fastest/cheapest options. Not fabricated. |
| Passenger transport modes (car/jeep/etc.) | No | EcoRoute is a waste-collection planning tool, not a passenger transport app. Not applicable. |
| Saved trips / saved routes | No | No save-route or saved-trip control is visible. Not applicable. |
| Bookings / payments | No | The application has no booking or payment flow. Not applicable. |
| Trip history / completed trip details | Partial / not accessible | The dashboard has previous-route summary text, but no populated trip-detail list for this account. Real creation would require mutating production data, so it is not automated. |
| Backend database schema/engine | Not publicly visible | No direct database access. Only browser-observable requests/responses and UI states are documented; engine/schema are explicitly unknown. |

## 3. Observed API boundary (browser-observable only)

The tests and mocks reference these request paths because the live application
issues them; the exact JSON shapes below are the shapes used by the project's
deterministic mocks, not proof that the production backend always returns them.

| Method / path pattern | Purpose observed | Test treatment |
|---|---|---|
| `GET /api/ml/routes/operation/status/{YYYY-MM-DD}` | Current operation status (`NotStarted` / `Completed`) and whether waste data exists | Live `NotStarted`; `Completed` and 500 mocked |
| `GET /api/ml/routes/history/**` | Route/operation history for the selected date | Live/404 empty; 500 mocked |
| `GET /api/ml/insights/**` | Dashboard insight content | Live empty/fallback; 500 mocked |
| `GET /api/Waste**` | Waste data / area list | Live 17 areas; 500 mocked |
| CSV upload/export controls in Waste Data and Settings | Import/export UI | Dialogs opened and cancelled; no real import/export |

These are browser-observable boundaries. The application's backend, database
engine, schema, authentication tokens, and server-side business rules are not
directly visible or accessible from this project and are not guessed.

## 4. Reference repository review

`https://github.com/deanbarquio/playwright-automation` is a reference outline for a
Playwright + TypeScript E2E project. Its guidance matches the patterns used here:

- Locators and actions live in page objects; specs contain assertions.
- Accessible locators are preferred; CSS is a fallback.
- No fixed `page.waitForTimeout(...)` sleeps; Playwright web-first assertions retry.
- Tests are independent and safe in any order; stateful destructive flows are avoided
  or blocked (`blockWrites` in the reference).
- A setup project logs in once and saves storage state; separate projects handle
  authenticated and unauthenticated specs.
- Credentials live in a git-ignored `.env` / `.env.test`, never in committed files.

The EcoRoute project keeps this structure (Page Objects, fixtures, setup project,
unauthenticated/authenticated projects, `.env` handling) while using `page.route`
mocks only for deterministic boundary states that the inspected account cannot
safely produce.

## 5. Not verified / limitations

- Populated route rows, real route-detail navigation, and real Collection Report
  saving were not automated because they require creating/completing a real
  operation, which would mutate production data.
- The inspected account has no operation history, routes, or waste records for the
  current server date; populated flows therefore cannot be demonstrated live.
- The exact database engine, schema, and backend architecture are unknown; only
  browser-observable behavior is asserted.
- The live third-party site can change; suite results are valid for the recorded
  run date and environment.
