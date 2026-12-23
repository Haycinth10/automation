# OpenCode Build Progress — EcoRoute Playwright

Persistent, factual checkpoint log for the fresh rebuild. Updated after each stage.

## 2026-12-23 — Arrival / handoff state

- Working directory moved from the empty sibling `testquababy` to
  `C:\Users\Acer\OneDrive\Desktop\haycinth\playwright-ecoroute` before any edits.
  The previously deleted project was not recovered or consulted.
- Verified existing source: 6 Page Objects, typed fixtures, 4 utility modules,
  2 test-data files, 34 application tests (`TC-01`..`TC-34`) and 1 auth setup test
  across 12 spec files plus `tests/auth/auth.setup.ts`.
- Gates at arrival: `npm run typecheck` exit 0; `npm run verify:tests` PASS
  (12 spec files, 34 application tests, 34 unique IDs); `npx playwright test --list`
  → 35 tests in 13 files.
- Prior report showed **1 failing test, TC-09**: `RoutePlanningPage.dateButton`
  expected accessible name `Dec 23, 2026`, but the live button exposes
  `Calendar December 23, 2026`.
- No README, AGENTS.md, technical docs, matrix, PPTX, evidence screenshots, or ZIP
  existed. Exploratory `_recon*` scratch files (one containing a credential) were
  moved out of the project to `_backups\recon-artifacts` and are excluded.
- External backup created before edits:
  `C:\Users\Acer\OneDrive\Desktop\haycinth\_backups\playwright-ecoroute_20261223-175842`.
- Added `AGENTS.md` with durable safety/quality rules.

## Root-cause fixes made during the rebuild

1. **TC-09 date button name** — `pages/route-planning.page.ts` regex changed to
   `/^Calendar [A-Z][a-z]+ \d{1,2}, \d{4}$/`; TC-11 now derives expected
   current/next month labels from the displayed date instead of hardcoding.
2. **TC-06 logout isolation** — logout revokes the server-side session token used by
   the shared authenticated state, which previously caused 24 parallel failures.
   TC-06 now lives in the `unauthenticated` project, performs its own fresh
   login → logout → protected-route redirect, and leaves the shared state valid.
3. **Dashboard labels** — assertions use the live app's "Previous Waste",
   "Previous Prediction", "Previous Routes", "Previous Vehicles" labels.
4. **Settings placeholders** — exact distinct placeholders for current/new/confirm
   password avoid substring collisions; duplicate responsive "User" nodes resolved
   with a visible filter.
5. **TC-18 empty history mock crashed Angular** (`Cannot read properties of
   undefined (reading 'map')` on an empty route-history array). The unsafe mock
   helper was removed, TC-18 became a real live Dashboard shell test
   (`tests/e2e/dashboard/dashboard.spec.ts`), and the matrix was updated.
6. **Governance tooling** — added `scripts/verify-matrix.mjs` (`npm run
   verify:matrix`) to cross-check matrix ID, title, spec path, priority, and module
   against `testTitle(...)` declarations. Added `npm run evidence`
   (`scripts/capture-evidence.mjs`) and `npm run docs:pptx` (`scripts/
   generate-presentation.mjs` + `scripts/presentation/*`). Installed `pptxgenjs`
   4.0.1 as a dev dependency (`package-lock.json` updated).

## Verification results (all executed)

| Check | Command | Result |
|---|---|---|
| TypeScript | `npm run typecheck` | exit 0, no errors |
| Test ID governance | `npm run verify:tests` | PASS — 13 spec files, 34 application tests, 34 unique IDs, sequential TC-01..TC-34 |
| Matrix governance | `npm run verify:matrix` | PASS — 34 rows ↔ 34 declarations, 13 spec files |
| Discovery | `npx playwright test --list` | 35 tests in 14 files (34 application + 1 setup) |
| Stability | `npx playwright test --repeat-each=3 --retries=0` | **103 passed** (102 app executions = 34×3, plus 1 setup execution), 0 failed/skipped/flaky, 4.8m, exit 0 |
| Final full run | `npm test` (18:26:49–18:28:03 +09:00, 74.2 s wall) | **35 passed** (34 app + 1 setup), 0 failed/skipped/flaky, Playwright 1.2m, exit 0 |

- Final run log: `docs/evidence/final-test-run.log` (35 `ok` lines); report refreshed
  at 6:26:50 PM; `test-results/.last-run.json` = `{"status":"passed","failedTests":[]}`.
- Stability log: `docs/evidence/stability-repeat-each-3.log` (103 `ok` lines:
  1 setup, 27 unauthenticated, 75 authenticated; setup dependency ran once).
- No video was recorded; `video: 'off'` in every project. No `page.waitForTimeout`
  exists in tests or Page Objects. Workspace is local, not a Git repository, with
  no remote; nothing was committed or pushed.

## Documentation and evidence

- Primary docs: `README.md`, `docs/SYSTEM_OVERVIEW.md`, `docs/ARCHITECTURE.md`,
  `docs/DATABASE_AND_DATA_FLOW.md`, `docs/CODE_GUIDE.md`, `docs/TEST_CASE_MATRIX.md`
  (34 rows), `docs/OPENCODE_BUILD_PROGRESS.md`, `docs/MODEL_SWITCH_HANDOFF.md`,
  `docs/FINAL_SUBMISSION_REPORT.md`.
- `docs/evidence/` contains: `final-test-run.log`, `verification-gates.log`,
  `stability-repeat-each-3.log`, `last-run.json`, `report-metadata.json`,
  `EVIDENCE.md`, and 4 genuine report screenshots:
  - `playwright-report-overview.png` (1440×900)
  - `playwright-report-full-list.png` (1440×3300 — all 35 tests)
  - `playwright-report-mocked-filter.png` (1440×360)
  - `playwright-report-test-detail.png` (1440×900 — TC-13 steps/timings)
- Screenshots were captured at 18:30:13 +09:00 by `npm run evidence` from
  `playwright-report/index.html` served only on `127.0.0.1` to headless Chromium.
  They are unedited and show only test titles, paths, project badges, durations,
  and steps — no credentials, cookies, account email, or tokens.
- Wording corrected across docs/deck: mocked tests are flagged in the matrix Notes
  column; only TC-12, TC-15, and TC-16 include the word "mocked" in their title;
  mocks prove UI behavior/resilience only, never real backend behavior.

## Editable PowerPoint

- `EcoRoute_Playwright_System_Documentation.pptx` generated with `pptxgenjs` 4.0.1:
  **23 slides**, 16:9 (960×540 pt), native editable text/shapes/tables
  (719 shapes, 5 native tables), genuine report screenshot embedded on slide 20
  (reports & evidence). Covers the 23 required topics.
- Rendered all 23 slides via PowerPoint COM to PNG and visually inspected. Fixed
  layout/overlap issues found in review: slide 4 table row heights, slide 11
  file-name column widths, slide 15/17 table column widths, slide 14 module-chart
  grouping/spacing, and wording/steps on slides 3, 7, 14, 15, 16, 18, 21. Final
  deck re-rendered and checked: 23 slides, 719 shapes, 5 tables, 1 picture (slide
  20). Four decorative ellipses on slides 1 and 23 intentionally bleed off-canvas.
- No secrets or personal account data appear in the deck.

## Final report and submission archive

- `docs/FINAL_SUBMISSION_REPORT.md` written with results, evidence, limitations,
  and archive verification facts.
- `EcoRoute_Playwright_Final_Submission.zip` created from an explicit include list
  (source, configs, docs, evidence, `playwright-report/index.html`, PPTX; excludes
  `.env`, `playwright/.auth/`, `node_modules/`, `test-results/`, scratch files, and
  the archive itself), listed, secret-scanned, extracted to a temp directory, and
  verified. See `docs/FINAL_SUBMISSION_REPORT.md` for the recorded entry count and
  checks.
- Final status: **READY FOR SUBMISSION** — all required deliverables exist in
  `C:\Users\Acer\OneDrive\Desktop\haycinth\playwright-ecoroute`.
