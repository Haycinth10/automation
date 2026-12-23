# Evidence Index — EcoRoute Playwright Suite

All evidence in this folder was produced on **23 December 2026 (Asia/Manila, UTC+09:00)**
from real command execution and the completed Playwright HTML report. Nothing here
was fabricated, edited to change results, or copied from the previously deleted project.

## 1. Environment

| Item | Value |
|---|---|
| Workspace | Local folder `playwright-ecoroute` (not a Git repository, no remote) |
| OS / shell | Windows, PowerShell |
| Node.js / npm | v22.20.0 / 10.9.3 |
| Playwright / TypeScript | `@playwright/test` 1.66.1 / TypeScript 5.9.2 |
| Target | `https://ecorouteai.com` (live site) |
| Browser | Bundled Chromium (headless for evidence capture) |
| Video | `video: 'off'` in all projects — no video was recorded |

## 2. Verification gates — `verification-gates.log`

Captured **2026-12-23 18:26:18 +09:00**. Exact commands and results:

| Command | Result | Exit |
|---|---|---|
| `npm run typecheck` | `tsc --noEmit` produced no errors | 0 |
| `npm run verify:tests` | Spec files scanned: 13 · Application tests found: 34 · Unique IDs: 34 · Sequential from TC-01: true · PASS | 0 |
| `npm run verify:matrix` | Test declarations: 34 · Spec files scanned: 13 · PASS: Matrix matches all actual test declarations (ID, title, spec path, priority, module) | 0 |
| `npx playwright test --list` | 35 tests in 14 files (34 application tests + 1 auth setup test) | 0 |

## 3. Stability run — `stability-repeat-each-3.log`

- Command: `npx playwright test --repeat-each=3 --retries=0`
- Workers: 2 · Retries: 0
- Result: **103 passed**, **0 failed, 0 skipped, 0 flaky** — 102 application test executions
  (34 tests × 3) + 1 setup test execution (the `setup` dependency ran once; 1 `[setup]`,
  27 `[unauthenticated]`, and 75 `[authenticated]` `ok` lines; all 34 distinct TC IDs present).
- Playwright-reported duration: **4.8m**; log finished 18:18:44 +09:00; **exit code 0**
- The log contains **103 `ok` lines**. The repeat run's HTML report was subsequently
  overwritten by the fresh final `npm test` run described below (Playwright keeps only the
  latest report in `playwright-report/`).

## 4. Final full run — `final-test-run.log`

- Command: `npm test` (`playwright test`), 2 workers, retries 0
- Started: **2026-12-23 18:26:49 +09:00** · Finished: **18:28:03 +09:00** · Wall clock: **74.2 s**
- **Result: 35 passed (34 application tests + 1 setup test), 0 failed, 0 skipped, 0 flaky**
- Playwright-reported duration: **1.2m** (live-site latency varies between runs)
- Log contains **35 `ok` lines** and zero failing test lines; **exit code 0**
- `last-run.json` (copied from `test-results/.last-run.json`): `{"status": "passed", "failedTests": []}`
- This latest rerun refreshed `playwright-report/index.html` at **7:05:32 PM**
  (1.0m total), and the screenshots below were captured from that report.

## 5. HTML report screenshots — genuine, unedited

Captured with `npm run evidence` (`scripts/capture-evidence.mjs`) at
**2026-12-23 19:08:44 +09:00** (see `report-metadata.json`, `capturedAt` =
`2026-12-23T10:08:44.585Z`). Method: a local static HTTP server bound to `127.0.0.1`
served only `playwright-report/`; headless Chromium opened the report with
`colorScheme: 'light'` and saved viewport screenshots without editing. The script
refuses to capture if the report shows any failed, flaky, or skipped test.

The report header in every screenshot reads: **All 35 · Passed 35 · Failed 0 · Flaky 0 ·
Skipped 0 · 12/23/2026, 7:05:32 PM · Total time: 1.0m**.

| File | Size | What it shows |
|---|---|---|
| `playwright-report-overview.png` | 1440×900, 113,979 bytes | Report header counters plus the first test groups (auth setup, login validation, login, logout, session). |
| `playwright-report-full-list.png` | 1440×3300, 432,029 bytes | All 35 test rows in one tall capture — TC-01..TC-34 plus the setup test, grouped by spec file with project badges and durations. |
| `playwright-report-mocked-filter.png` | 1440×360, 45,487 bytes | Built-in report search filtered by `mocked` → 3 mocked-scenario titles (TC-12, TC-15, TC-16). |
| `playwright-report-test-detail.png` | 1440×900, 79,539 bytes | TC-13 detail page: title, spec location, recorded duration, `authenticated` badge, and every recorded step with timings. |

`report-metadata.json` records the report counts (all 35, passed 35, failed/flaky/skipped 0,
34 application tests + 1 setup test), report timestamp, and screenshot dimensions.

### Mocked vs. live coverage (honesty note)

- **Live, unmocked flows:** authentication/session tests (TC-01..TC-08, TC-34), dashboard
  shell (TC-18), waste data (TC-19..TC-22), settings (TC-23..TC-28), and mobile dashboard/
  waste-data layout (TC-29, TC-31).
- **Browser-level `page.route` mocks:** route planning and Collection Report scenarios
  (TC-09..TC-17, TC-30, TC-32, TC-33) intercept `/api/ml/routes/**`, `/api/ml/insights/**`,
  or `/api/Waste**` inside Chromium to simulate deterministic boundary states (completed
  operation, not-started status, 404/500 responses). These prove real UI behavior and
  resilience only — **not** that the real backend returns those states. The matrix
  Notes column identifies every mocked test; only TC-12, TC-15, and TC-16 include
  the word "mocked" in their title.

## 6. Screenshot & video scope

- No browser video, screen recording, or demo video exists; `video: 'off'` is enforced in
  `playwright.config.ts`.
- `playwright-report/` screenshots contain only test titles, spec paths, project badges,
  durations, and step descriptions. They contain no credentials, cookies, tokens, email
  addresses, or account profile data.
- `.env` and `playwright/.auth/state.json` were never read by the evidence script and are
  excluded from the submission archive.
- The 4 report screenshots are the only image evidence; no application-account screenshots
  are included, so no personal account details appear in docs, slides, or the archive.
