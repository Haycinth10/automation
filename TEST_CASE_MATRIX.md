# Test Case Matrix — EcoRoute Playwright Suite

- **Application:** EcoRoute AI — `https://ecorouteai.com`
- **Application test cases:** **34** (`TC-01` .. `TC-34`), all distinct and discoverable.
- **Setup test (not counted):** `tests/auth/auth.setup.ts` — "Auth setup (not counted): authenticate and save storage state".
- **Playwright full title format:** `TC-xx | <Test Case Title>` (via `utils/test-ids.ts`).
- **Verification:** `npm run verify:matrix` checks every row below against the real `testTitle(...)` declarations and spec paths. See verification result at the end of this file.

## Matrix

| Test Case ID | Test Case Title | Module / Feature Area | Priority | Spec File Path | Technique / Notes |
|---|---|---|---|---|---|
| TC-01 | Login succeeds with valid test credentials and opens the dashboard | Authentication | High | tests/e2e/auth/login.spec.ts | Live UI; uses local `.env` credentials |
| TC-02 | Login rejects an invalid password with a validation error | Authentication | High | tests/e2e/auth/login.spec.ts | Live UI; deterministic invalid password |
| TC-03 | Login with empty username and password shows a required-field error | Authentication | Medium | tests/e2e/auth/login.spec.ts | Live UI; empty-field validation |
| TC-04 | Unauthenticated access to the dashboard redirects to the login page | Authentication | High | tests/e2e/auth/session.spec.ts | Live UI; protected-route guard |
| TC-05 | Unauthenticated access to account settings redirects to the login page | Authentication | Medium | tests/e2e/auth/session.spec.ts | Live UI; protected-route guard |
| TC-06 | Logout clears the session and protects the dashboard afterward | Authentication | High | tests/e2e/auth/logout.spec.ts | Live UI; fresh session in unauthenticated project (server-side session revoked) |
| TC-07 | Forgot password with an empty email shows a required-field error | Authentication | Low | tests/e2e/auth/login-validation.spec.ts | Live UI; empty-field validation |
| TC-08 | Sign up with empty required fields shows the first validation error | Authentication | Low | tests/e2e/auth/login-validation.spec.ts | Live UI; empty-field validation |
| TC-09 | Route planning shows the empty state and summary cards when no operation exists | Route Search & Planning | High | tests/e2e/routes/route-search.spec.ts | Operation status API mocked (`NotStarted`, no waste data) |
| TC-10 | Route planning search with a non-matching term keeps the empty state | Route Search & Planning | Medium | tests/e2e/routes/route-search.spec.ts | Operation status API mocked (`NotStarted`) |
| TC-11 | Route planning date picker navigates months and selecting the available day closes it | Route Search & Planning | Medium | tests/e2e/routes/route-search.spec.ts | Operation status API mocked (`NotStarted`); dynamic month labels |
| TC-12 | A mocked completed operation shows the Operation Completed state and enables Collection Report | Route Search & Planning | High | tests/e2e/routes/route-results.spec.ts | Completed status mocked; live 404 history shows empty state |
| TC-13 | Collection Report opens and can be cancelled without saving records | Route Actions / Collection Report | High | tests/e2e/booking-or-trips/route-actions.spec.ts | Completed status + history 404 mocked; dialog cancelled, no save |
| TC-14 | Collection Report keeps Save Records disabled when no areas are assigned | Route Actions / Collection Report | Medium | tests/e2e/booking-or-trips/route-actions.spec.ts | Completed status + history 404 mocked; dialog cancelled, no save |
| TC-15 | A mocked history server error degrades gracefully to the empty route state | Error Handling / Route Planning | Medium | tests/e2e/routes/route-results.spec.ts | Completed status mocked + history 500 mocked |
| TC-16 | A mocked operation-status server error still renders the route planning shell | Error Handling / Route Planning | Medium | tests/e2e/routes/route-results.spec.ts | Operation status 500 mocked |
| TC-17 | A not-started operation with waste data shows Start Operation and no completed state | Route Search & Planning | Medium | tests/e2e/routes/route-results.spec.ts | Operation status mocked (`NotStarted`, has waste data) |
| TC-18 | Dashboard renders summary cards, history controls, AI insight fallback, and collection map | Dashboard | Medium | tests/e2e/dashboard/dashboard.spec.ts | Live UI |
| TC-19 | Waste Data Analytics shows the area list, empty states, and table headers | Waste Data Analytics | High | tests/e2e/profile-or-settings/waste-data.spec.ts | Live UI |
| TC-20 | Waste Data filter by Biodegradable applies the selection and keeps the empty result message | Waste Data Analytics | Medium | tests/e2e/profile-or-settings/waste-data.spec.ts | Live UI |
| TC-21 | Waste Data area search with a non-matching term keeps the empty result message | Waste Data Analytics | Medium | tests/e2e/profile-or-settings/waste-data.spec.ts | Live UI |
| TC-22 | Import Data opens the CSV upload modal and can be cancelled | Waste Data Analytics | Medium | tests/e2e/profile-or-settings/waste-data.spec.ts | Live UI; modal cancelled, no upload |
| TC-23 | Settings redirects to the account tab and displays account details | Settings — Account | High | tests/e2e/profile-or-settings/settings-account.spec.ts | Live UI; visible-filter for duplicate responsive nodes |
| TC-24 | Edit profile opens with current values and can be cancelled without saving | Settings — Account | Medium | tests/e2e/profile-or-settings/settings-account.spec.ts | Live UI; inputs non-empty, Save disabled, cancelled |
| TC-25 | Security page shows the password form and validates an empty submission | Settings — Security | High | tests/e2e/profile-or-settings/settings-security.spec.ts | Live UI; empty submission only, no password change |
| TC-26 | Data Preferences shows data overview, export options, and clears-data dialog can be cancelled | Settings — Data Preferences | Medium | tests/e2e/profile-or-settings/settings-data.spec.ts | Live UI; confirmation disabled, dialog cancelled |
| TC-27 | Delete Account opens a confirmation with a password field and can be cancelled | Settings — Account | High | tests/e2e/profile-or-settings/settings-account.spec.ts | Live UI; dialog cancelled |
| TC-28 | Security page lists active sessions and logout options | Settings — Security | Medium | tests/e2e/profile-or-settings/settings-security.spec.ts | Live UI |
| TC-29 | Mobile dashboard renders the header, summary cards, and logout without horizontal overflow | Responsive Layout | Medium | tests/e2e/profile-or-settings/responsive-and-errors.spec.ts | Live UI; 390×844 mobile viewport, overflow assertion |
| TC-30 | Mobile route planning renders the empty state and summary cards without horizontal overflow | Responsive Layout | Medium | tests/e2e/profile-or-settings/responsive-and-errors.spec.ts | 390×844 mobile viewport; operation status mocked (`NotStarted`) |
| TC-31 | Mobile waste data renders the heading and filters without horizontal overflow | Responsive Layout | Low | tests/e2e/profile-or-settings/responsive-and-errors.spec.ts | Live UI; 390×844 mobile viewport, overflow assertion |
| TC-32 | Dashboard with failed insights and waste APIs still renders its summary shell | Error Handling / Dashboard | High | tests/e2e/profile-or-settings/responsive-and-errors.spec.ts | Insights and Waste APIs 500 mocked |
| TC-33 | Route planning with a failed status API still renders its empty state | Error Handling / Route Planning | High | tests/e2e/profile-or-settings/responsive-and-errors.spec.ts | Operation status 500 mocked |
| TC-34 | Unauthenticated deep link to security settings redirects to login | Authentication | Medium | tests/e2e/auth/session.spec.ts | Live UI; protected-route guard |

## Summary by module

| Module / Feature Area | Tests | Count |
|---|---|---|
| Authentication | TC-01, TC-02, TC-03, TC-04, TC-05, TC-06, TC-07, TC-08, TC-34 | 9 |
| Dashboard | TC-18 | 1 |
| Route Search & Planning | TC-09, TC-10, TC-11, TC-12, TC-17 | 5 |
| Route Actions / Collection Report | TC-13, TC-14 | 2 |
| Error Handling / Route Planning | TC-15, TC-16, TC-33 | 3 |
| Error Handling / Dashboard | TC-32 | 1 |
| Waste Data Analytics | TC-19, TC-20, TC-21, TC-22 | 4 |
| Settings — Account | TC-23, TC-24, TC-27 | 3 |
| Settings — Security | TC-25, TC-28 | 2 |
| Settings — Data Preferences | TC-26 | 1 |
| Responsive Layout | TC-29, TC-30, TC-31 | 3 |
| **Total application tests** | | **34** |

## Mapping to assignment coverage categories

| Assignment category | Tests | Count |
|---|---|---|
| A. Authentication and session handling | TC-01, TC-02, TC-03, TC-04, TC-05, TC-06, TC-07, TC-08, TC-34 | 9 |
| B. Route search and planning | TC-09, TC-10, TC-11, TC-12, TC-15, TC-16, TC-17, TC-30, TC-33 | 9 |
| C. Route/trip details and actions | TC-12, TC-13, TC-14, TC-17 | 4 |
| D. Account, history, responsive, and error states | TC-18, TC-19, TC-20, TC-21, TC-22, TC-23, TC-24, TC-25, TC-26, TC-27, TC-28, TC-29, TC-31, TC-32 | 14 |
| **Total** | | **34** |



### Not-applicable / unsupported assignment scenarios

- **Eco scores, fastest/cheapest route options, passenger transport modes, saved trips:** not applicable; EcoRoute is a municipal waste-collection planner. Documented in docs/SYSTEM_OVERVIEW.md and docs/APP_FEATURE_INVENTORY.md.
- **Route metric values (distance/ETA), state persistence after reload:** not asserted because the live account has no operation history or routes for the current server date, and asserting server-derived values would require mutating production data. The route planning shell, summary-card labels, operation states (TC-09, TC-12, TC-17), and Collection Report dialog (TC-13, TC-14) are covered instead.
- **Profile/preference save updates:** not executed to avoid mutating the test account; only open/cancel/validate flows are covered (TC-24, TC-25, TC-26, TC-27).
- **Explicit desktop viewport check:** desktop is the default viewport for all authenticated tests; no dedicated overflow assertion is added because mobile overflow is explicitly asserted (TC-29, TC-30, TC-31) and no desktop overflow was observed.

## Setup test (excluded from application numbering)

| Item | Title | Spec File Path | Note |
|---|---|---|---|
| Setup | Auth setup (not counted): authenticate and save storage state | tests/auth/auth.setup.ts | Logs in once and writes `playwright/.auth/state.json`; not an application test case and not counted in the 34. |

## Verification result

- `npm run verify:tests` → PASS: 13 spec files scanned, 34 application tests, 34 unique IDs, sequential from TC-01.
- `npm run verify:matrix` → PASS: every matrix row matches an actual `testTitle(...)` declaration (ID, title, spec path); all declarations are present in the matrix (recorded in `docs/evidence/` and `docs/FINAL_SUBMISSION_REPORT.md`).

