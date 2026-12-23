# Database and Data Flow — EcoRoute Playwright Suite

This document separates **confirmed facts** (observed in the browser / project files)
from **reasonable architectural inferences** and **unknowns**. Nothing here invents a
database engine, schema, table, or server architecture.

## 1. Summary

- This repository is an **external black-box UI automation suite**. It contains **no
  production database**, no database driver, no schema/migrations, and no direct
  backend connection.
- The only project-owned "data" consists of TypeScript constants in `test-data/`
  and local Playwright artifacts (`playwright/.auth/state.json`, reports, results).
- Automation validates EcoRoute through its **rendered UI** and **browser-visible
  network requests**. Some tests intercept those browser requests with
  `page.route(...)` to simulate error/completed states; mocks live only in the test
  browser and never reach EcoRoute's servers.
- Direct database access was not provided and was not attempted.

## 2. Confirmed facts — browser-to-application interaction

Observed during live inspection on 2026-12-23 (Chrome/Chromium via Playwright,
authenticated with the local dummy account):

### 2.1 Application behavior
- Single-page web app served from `https://ecorouteai.com`; client-side routing for
  `/login`, `/signup`, `/forgot-password`, `/dashboard`, `/waste-data`,
  `/route-planning`, `/settings`, `/settings/account`, `/settings/security`,
  `/settings/data-preferences`.
- Unauthenticated visits to protected routes (`/dashboard`, `/settings/account`,
  `/settings/security`) redirect to `/login`.
- Login sets an **HttpOnly, Secure session cookie** named `ecoroute_auth` scoped to
  path `/api` (session cookie, no explicit expiry observed). User display/profile data
  is also stored client-side in browser storage (for example a `ecoroute_user`
  localStorage entry was observed in storage-state inspection).
- Logout clears the browser session and **revokes the server-side session**: a browser
  context restoring the old storage state is redirected to `/login` after logout
  (confirmed when parallel tests using shared storage state were logged out).
  Logging in a second browser context did **not** invalidate the first context's
  session during a short probe window.
- Application date/time is driven by the server's `Asia/Manila` time (observed via
  `/api/system/time`, `currentDate: "2026-12-23"`); the UI labels its calendar day
  according to that server date.

### 2.2 Browser-visible API requests observed

All paths are relative to `https://ecorouteai.com`. Response shapes are paraphrased
from observed traffic; no secrets or personal values are reproduced.

| Method | Endpoint (observed) | Observed purpose / response shape |
|---|---|---|
| `POST` | `/api/Auth/login` | Body `{ usernameOrEmail, password, rememberMe }`. On success returns user profile JSON (`userId`, `fullName`, `email`, `username`, `role`, `isOnboardingComplete`, `requiresTwoFactor`) and sets the auth cookie. |
| `GET` | `/api/Onboarding/status` | `{ "isOnboardingComplete": true }`. |
| `GET` | `/api/system/time` | `{ timeZone: "Asia/Manila", currentDate, currentDateTime }`; used by the UI for "today". |
| `GET` | `/api/ml/routes/operation/status/{YYYY-MM-DD}` | Observed shapes: `{ "status": "NotStarted", "hasWasteData": false }` and (mocked in tests) `{ "status": "Completed", "hasWasteData": true }`. Live value was `NotStarted` on the inspected date. |
| `GET` | `/api/ml/routes/history/dates` | Array of dates with operation history; observed `[]` for the test account. |
| `GET` | `/api/ml/routes/history/{YYYY-MM-DD}` | Returns route history when present; live account returned HTTP 404 with `{ "message": "No operation history exists for this date." }`, and the UI shows "No routes found." |
| `POST` | `/api/ml/routes/operation/start` | Triggered only by clicking **Start Operation**; during exploratory inspection it returned a "No feasible collection route can be generated..." message (route distance exceeded the vehicle limit). **Tests do not call this endpoint.** |
| `GET` | `/api/areas` | Array of 17 predefined Talamban collection areas: `areaId`, `areaName`, `populationDensity`, `latitude`, `longitude`, `isActive` (observed only `USC Talamban Campus` active). |
| `GET` | `/api/Vehicles` | Vehicle configuration list used by route planning (observed on dashboard/route-planning load). |
| `GET` | `/api/Waste?startDate=...&endDate=...` | Waste records for the dashboard/history range; observed empty for the inspected test account. |
| `GET` | `/api/Waste/report-upload-status?operationDate={date}` | `{ operationDate, uploaded: false }` in the observed account. |
| `GET` | `/api/ml/insights?targetDate={date}` | AI insight/prediction data for the dashboard; UI showed the fallback "No prediction available yet. Upload waste collection data to generate your first AI insight." |

Also observed: Cloudflare RUM beacon requests to `/cdn-cgi/rum` (analytics; not part of
the application logic under test).

### 2.3 Project-owned test data and fixtures

| Path | Contents | Role |
|---|---|---|
| `test-data/route-search.data.ts` | `routeSearchQueries.noMatch`, `existingArea`; `routePlanningEmptyStatus`; `routePlanningCompletedStatus` | Deterministic inputs and mocked status payloads. |
| `test-data/invalid-inputs.data.ts` | Empty credentials, malformed email string, invalid password literal | Negative login/sign-up coverage; not a real credential. |
| `utils/route-planning-mocks.ts` | `page.route` handlers | Browser-level network interception for deterministic boundary states. |
| `playwright/.auth/state.json` | Playwright storage state (cookie + localStorage) | Generated fresh by `auth.setup.ts`; **secret**, ignored by git, never included in docs or ZIP. |
| `playwright-report/`, `test-results/` | Generated reports/artifacts | Evidence; no database content. |

## 3. Data flow

```text
Playwright test (Node.js)
   |
   |  UI actions via Chromium
   v
Chromium browser context  --[optional page.route mocks: intercept /api/** in-browser]-->
   |
   |  HTTPS requests: SPA pages + /api/*
   v
EcoRoute AI web application (static SPA assets)
   |
   |  fetch/XHR to REST endpoints listed above
   v
EcoRoute backend services (auth, waste data, route planning, ML/insights)
   |
   v
EcoRoute data store(s)  <-- NOT directly accessible; engine/schema unknown
```

- **Authentication flow:** `.env` → `utils/env.ts` → `LoginPage.login()` fills the
  live form → browser sends `POST /api/Auth/login` → server sets HttpOnly
  `ecoroute_auth` cookie → SPA routes to `/dashboard` → Playwright saves cookies and
  localStorage to `playwright/.auth/state.json` → authenticated project contexts load
  that state and send it with `/api/*` requests.
- **Mocking flow:** `page.route('**/api/...')` fulfills the request inside the browser
  before it leaves for the network. No server data changes and no production
  database is touched. A mocked 500 or "Completed" status is therefore evidence of UI
  behavior only, not proof of backend/database state.
- **Test-data flow:** fixed TypeScript constants are passed into page objects or
  mocks; no test writes persistent data to EcoRoute. All mutating dialogs (Delete
  Account, Clear all data, Save Records, Import Data, Start Operation) are opened and
  cancelled or avoided entirely.

## 4. Reasonable architectural inferences (not verified)

These are **inferences** from observed browser behavior, labelled as such:

- The frontend appears to be an Angular single-page application (templates carry
  `_ngcontent-*` attributes and the app uses client-side routing) served through
  Cloudflare.
- A server-side session store or token mechanism exists because logout revokes the
  session token for other contexts using the same cookie, and because a second login
  did not revoke an earlier one within the probe window.
- The backend exposes separate modules for authentication, areas/vehicles/waste data,
  route planning, and ML insights, based on URL prefixes and response shapes. Their
  internal implementation is not visible from the browser.
- The route-planning history endpoint likely returns route rows with fields matching
  the UI table columns (Route ID, Collection Areas, Vehicle, Predicted Waste, Stops,
  Distance, Status, ETA, Actions), but no populated response was observed and no
  schema is invented here.

## 5. Unknowns / not verifiable from this project

- Database engine, provider, schema, tables, constraints, indexes, and retention.
- Backend language/framework, hosting topology, ML model implementation, and
  background jobs.
- Exact auth token format/signing, session lifetime/expiry policy, and 2FA backend.
- Real populated shapes for route history, operation status transitions when an
  operation exists, waste records, or AI insights.
- Any direct database access path — none was provided, and none is used.

## 6. Handling of sensitive data

- Credentials exist only in local `.env` (ignored by `.gitignore`; placeholders only in
  `.env.example`).
- `playwright/.auth/state.json` and the `playwright/.auth/` folder are ignored by git
  and excluded from `EcoRoute_Playwright_Final_Submission.zip`.
- Reports/evidence contain only rendered UI/report content; no passwords, cookies, or
  tokens are printed in docs, slides, logs, or screenshots.
