import {
  pptx,
  C,
  FONT,
  MONO,
  addContentSlide,
  card,
  text,
  bullets,
  codeBlock,
  pill,
  infoCard,
  stepCircle,
  arrow,
  addTable,
  headerRow,
  cell,
} from './theme.mjs';

function lifecycleCard(slide, x, y, w, h, number, title, body) {
  card(slide, x, y, w, h);
  stepCircle(slide, x + 0.2, y + 0.2, 0.42, number, { size: 12.5 });
  text(slide, title, x + 0.74, y + 0.14, w - 0.9, 0.5, {
    size: 12.5,
    bold: true,
    color: C.primary,
    valign: 'middle',
  });
  text(slide, body, x + 0.2, y + 0.78, w - 0.4, h - 0.88, {
    size: 10.2,
    lineSpacing: 1.08,
  });
}

function flowStep(slide, x, y, w, number, title, body) {
  stepCircle(slide, x, y, 0.3, number, { size: 10 });
  text(slide, title, x + 0.42, y - 0.02, w - 0.42, 0.24, {
    size: 10.8,
    bold: true,
    color: C.primary,
  });
  text(slide, body, x + 0.42, y + 0.22, w - 0.42, 0.4, {
    size: 9.8,
    color: C.body,
    lineSpacing: 1.03,
  });
}

export function buildSlidesB() {
  // ------------------------------------------------------------------ Slide 9
  {
    const slide = addContentSlide(
      pptx,
      'Execution lifecycle',
      'How a full Playwright run unfolds',
      'Setup runs once, unauthenticated specs run in fresh contexts, then authenticated specs reuse saved state.'
    );
    const steps = [
      [
        'Load configuration',
        'playwright.config.ts imports utils/env.ts. dotenv loads local .env; required BASE_URL, TEST_EMAIL, TEST_PASSWORD fail fast if missing or empty.',
      ],
      [
        'Discover tests',
        '35 tests in 14 files: 34 application tests across 13 spec files + 1 auth.setup.ts. The setup test is never counted toward the 34.',
      ],
      [
        'Run setup project',
        '1 worker, fullyParallel false. Opens /login, logs in through the UI, expects /dashboard + heading, writes playwright/.auth/state.json.',
      ],
      [
        'Unauthenticated project',
        '9 tests in fresh contexts with no storage state: login, login-validation, session, and logout (TC-06 uses its own fresh session).',
      ],
      [
        'Authenticated project',
        'Depends on setup. 25 tests load state.json; each test still gets an isolated context. fullyParallel true, 2 workers, retries 0.',
      ],
      [
        'Report & artifacts',
        'list + html reporters refresh playwright-report/. Failure screenshots only; video off. Evidence is captured from the completed run.',
      ],
    ];
    const xs = [0.62, 4.72, 8.82];
    steps.forEach((step, index) => {
      const col = index % 3;
      const row = Math.floor(index / 3);
      lifecycleCard(slide, xs[col], 1.5 + row * 2.22, 3.9, 1.95, index + 1, step[0], step[1]);
      if (col < 2) arrow(slide, pptx, 'right', xs[col] + 3.93, 2.34 + row * 2.22, 0.14, 0.24);
    });
    arrow(slide, pptx, 'down', 2.44, 3.48, 0.24, 0.2);

    card(slide, 0.62, 5.95, 12.1, 0.82, { fill: C.mintBg, line: 'BBF7D0', shadow: false });
    text(slide, 'Timing & retry policy', 0.84, 6.05, 2.2, 0.24, {
      size: 10.8,
      bold: true,
      color: C.primary,
    });
    text(
      slide,
      'retries 0  ·  test timeout 60 s  ·  expect 10 s  ·  action 15 s  ·  navigation 30 s  ·  workers 2 local / 1 CI  ·  trace on-first-retry (no retries by default)  ·  screenshot only-on-failure  ·  video off',
      0.84,
      6.32,
      11.66,
      0.32,
      { size: 10.2, color: C.body, valign: 'middle' }
    );
  }

  // ------------------------------------------------------------------ Slide 10
  {
    const slide = addContentSlide(
      pptx,
      'Test configuration',
      'playwright.config.ts at a glance',
      'Explicit timeouts, zero retries, failure-only artifacts, and three projects with clear responsibilities.'
    );
    const rows = [
      headerRow(['Setting', 'Configured value']),
      [cell('testDir / testMatch', { bold: true }), cell('./tests  ·  /\\.spec\\.ts$/', { fontFace: MONO, size: 9.8 })],
      [cell('fullyParallel / retries', { bold: true }), cell('true  ·  0 (no retry masking)', { fontFace: MONO, size: 9.8 })],
      [cell('workers', { bold: true }), cell('2 locally  ·  1 in CI', { fontFace: MONO, size: 9.8 })],
      [cell('timeouts', { bold: true }), cell('test 60 s · expect 10 s · action 15 s · navigation 30 s', { fontFace: MONO, size: 9.3 })],
      [cell('reporter', { bold: true }), cell("list + html → playwright-report/ (open: 'never')", { fontFace: MONO, size: 9.3 })],
      [cell('outputDir', { bold: true }), cell('test-results (failure artifacts only)', { fontFace: MONO, size: 9.8 })],
      [cell('baseURL', { bold: true }), cell('env.baseUrl loaded from local .env', { fontFace: MONO, size: 9.8 })],
      [cell('trace / screenshot', { bold: true }), cell('on-first-retry  ·  only-on-failure', { fontFace: MONO, size: 9.8 })],
      [cell('video', { bold: true }), cell('off in all projects — no permission granted', { fontFace: MONO, size: 9.8 })],
      [cell('locale / timezoneId', { bold: true }), cell('en-PH  ·  Asia/Manila', { fontFace: MONO, size: 9.8 })],
    ];
    addTable(slide, rows, {
      x: 0.62,
      y: 1.5,
      w: 6.4,
      colW: [1.75, 4.65],
      rowH: [0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4],
      fontSize: 10.2,
      margin: 4,
    });

    infoCard(
      slide,
      7.22,
      1.5,
      5.5,
      1.42,
      'setup — auth bootstrap',
      'auth.setup.ts · fullyParallel: false · workers: 1\nLogs in through /login and writes playwright/.auth/state.json. Not counted as an application test.',
      { bodySize: 10.3, titleSize: 12.2, accent: C.accent }
    );
    infoCard(
      slide,
      7.22,
      3.06,
      5.5,
      1.55,
      'unauthenticated — fresh contexts',
      'login | login-validation | session | logout specs\nNo storageState · 9 tests · includes TC-06 logout in its own fresh session.',
      { bodySize: 10.3, titleSize: 12.2, accent: C.blue }
    );
    infoCard(
      slide,
      7.22,
      4.75,
      5.5,
      1.55,
      'authenticated — shared saved state',
      'depends on setup · ignores auth specs\nstorageState: playwright/.auth/state.json · 25 tests · video: off.',
      { bodySize: 10.3, titleSize: 12.2, accent: C.amber }
    );
  }

  // ------------------------------------------------------------------ Slide 11
  {
    const slide = addContentSlide(
      pptx,
      'Page Object Model',
      'Six focused Page Objects in pages/',
      'Locators and actions live in Page Objects; specs stay readable and assert user-visible behavior.'
    );
    const pages = [
      ['BasePage', 'base.page.ts', 'Holds page; generic goto(path) helper.'],
      ['LoginPage', 'login.page.ts', 'Placeholder inputs, Log In button, sign-up/forgot links; login(email, password).'],
      ['DashboardPage', 'dashboard.page.ts', 'Heading, logout, Previous * cards, history/insight headings, week buttons, insight fallback, map controls; expectSummaryShell().'],
      ['RoutePlanningPage', 'route-planning.page.ts', 'Date button regex, search, operation buttons, metrics, calendar hint/month nav/available day, Collection Report dialog.'],
      ['WasteDataPage', 'waste-data.page.ts', 'Heading, Import/Export, area search, waste-type combobox, Import dialog, empty-state messages.'],
      ['SettingsPage', 'settings.page.ts', 'Account edit/delete, exact password placeholders, clear-data dialog, cancel helpers.'],
    ];
    const xs = [0.62, 4.72, 8.82];
    pages.forEach((p, index) => {
      const col = index % 3;
      const row = Math.floor(index / 3);
      const x = xs[col];
      const y = 1.5 + row * 1.78;
      card(slide, x, y, 3.9, 1.64);
      text(slide, p[0], x + 0.2, y + 0.14, 1.78, 0.3, {
        size: 12.4,
        bold: true,
        color: C.primary,
        fontFace: MONO,
      });
      text(slide, p[1], x + 1.95, y + 0.17, 1.78, 0.24, {
        size: 8.8,
        color: C.accentText,
        fontFace: MONO,
        align: 'right',
      });
      text(slide, p[2], x + 0.2, y + 0.54, 3.5, 0.98, {
        size: 10.2,
        lineSpacing: 1.06,
      });
    });

    card(slide, 0.62, 5.1, 5.95, 1.55);
    text(slide, 'Locator & action conventions', 0.84, 5.22, 5.5, 0.3, {
      size: 12.2,
      bold: true,
      color: C.primary,
    });
    bullets(
      slide,
      [
        'getByRole / getByPlaceholder / getByText first; no deep CSS or XPath chains.',
        'Exact placeholders prevent substring collisions (new vs confirm password).',
        'No page.waitForTimeout(...) sleeps in specs or Page Objects.',
      ],
      0.84,
      5.6,
      5.5,
      0.95,
      { size: 10.1, gap: 3 }
    );

    card(slide, 6.77, 5.1, 5.95, 1.55, { fill: C.terminal, line: '1E4D3A', shadow: false });
    text(slide, 'RoutePlanningPage — real locator pattern', 6.97, 5.2, 5.5, 0.26, {
      size: 10.2,
      bold: true,
      color: '86EFAC',
      fontFace: MONO,
    });
    codeBlock(
      slide,
      [
        "readonly dateButton = this.page.getByRole('button',",
        "  { name: /^Calendar [A-Z][a-z]+ \\d{1,2}, \\d{4}$/ }).first();",
        'async selectAvailableDay(day: number) {',
        "  await this.page.getByRole('button', { name: String(day),",
        "    exact: true, disabled: false }).first().click();",
        '}',
      ],
      6.97,
      5.5,
      5.55,
      1.05,
      { size: 9.2, spaceAfter: 1.5, lineSpacing: 1.0 }
    );
  }

  // ------------------------------------------------------------------ Slide 12
  {
    const slide = addContentSlide(
      pptx,
      'Fixtures & reusable setup',
      'Typed Page Object fixtures keep specs uniform',
      'tests/fixtures/index.ts extends Playwright’s base test with lazily constructed Page Objects.'
    );
    card(slide, 0.62, 1.5, 7.3, 5.05, { fill: C.terminal, line: '1E4D3A', shadow: false });
    text(slide, 'tests/fixtures/index.ts', 0.86, 1.66, 6.8, 0.28, {
      size: 11,
      bold: true,
      color: '86EFAC',
      fontFace: MONO,
    });
    codeBlock(
      slide,
      [
        { text: "import { test as base, expect } from '@playwright/test';", color: 'BBF7D0' },
        { text: '// ...5 Page Object imports', color: '86EFAC' },
        { text: '' },
        { text: 'type Fixtures = {', color: 'FFFFFF', bold: true },
        { text: '  loginPage: LoginPage; dashboardPage: DashboardPage;' },
        { text: '  routePlanningPage: RoutePlanningPage; wasteDataPage: WasteDataPage;' },
        { text: '  settingsPage: SettingsPage;' },
        { text: '};' },
        { text: '' },
        { text: 'export const test = base.extend<Fixtures>({', color: 'FFFFFF', bold: true },
        { text: '  loginPage: async ({ page }, use) => use(new LoginPage(page)),' },
        { text: '  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),' },
        { text: '  routePlanningPage: async ({ page }, use) => use(new RoutePlanningPage(page)),' },
        { text: '  wasteDataPage: async ({ page }, use) => use(new WasteDataPage(page)),' },
        { text: '  settingsPage: async ({ page }, use) => use(new SettingsPage(page)),' },
        { text: '});' },
        { text: 'export { expect };', color: 'FFFFFF', bold: true },
      ],
      0.86,
      2.08,
      6.8,
      4.25,
      { size: 10.2, spaceAfter: 3.2, lineSpacing: 1.03 }
    );

    infoCard(
      slide,
      8.12,
      1.5,
      4.6,
      1.55,
      'Typed injection',
      'base.extend<Fixtures>({...}) creates each Page Object lazily from the test’s own page. No manual new in specs.',
      { bodySize: 10.5, titleSize: 12.3 }
    );
    infoCard(
      slide,
      8.12,
      3.2,
      4.6,
      1.55,
      'Uniform test API',
      "Specs import { expect, test } from '../../fixtures' and request only the fixtures they use, e.g. async ({ page, routePlanningPage }) => {...}.",
      { bodySize: 10.5, titleSize: 12.3, accent: C.blue }
    );
    infoCard(
      slide,
      8.12,
      4.9,
      4.6,
      1.65,
      'Reusable setup layers',
      'Auth setup saves storage state once. utils/ supplies env, helpers, mocks, and test IDs. test-data/ holds deterministic inputs and status payloads.',
      { bodySize: 10.5, titleSize: 12.3, accent: C.amber }
    );
  }

  // ------------------------------------------------------------------ Slide 13
  {
    const slide = addContentSlide(
      pptx,
      'Authentication & session',
      'From local .env to isolated authenticated contexts',
      'Real UI login creates a storage state; logout is tested in its own fresh session because it revokes the server token.'
    );
    card(slide, 0.62, 1.5, 6.4, 3.95);
    const authSteps = [
      ['Local .env', 'BASE_URL, TEST_EMAIL, TEST_PASSWORD; values never printed, logged, or committed.'],
      ['utils/env.ts', 'dotenv loads project-root .env; required() throws a clear error if a key is missing or empty.'],
      ['LoginPage.login()', 'Fills the real /login placeholders and clicks Log In.'],
      ['POST /api/Auth/login', 'Server sets HttpOnly ecoroute_auth cookie (path /api); user info is stored client-side.'],
      ['auth.setup.ts', 'Expects /dashboard + heading; writes playwright/.auth/state.json.'],
      ['Authenticated contexts', 'Load saved state; each test still gets its own isolated browser context.'],
    ];
    authSteps.forEach((step, index) => {
      const y = 1.68 + index * 0.6;
      stepCircle(slide, 0.84, y, 0.3, index + 1, { size: 10 });
      text(slide, step[0], 1.26, y - 0.02, 5.5, 0.22, {
        size: 10.8,
        bold: true,
        color: C.primary,
      });
      text(slide, step[1], 1.26, y + 0.2, 5.55, 0.34, {
        size: 9.7,
        lineSpacing: 1.02,
      });
    });

    card(slide, 0.62, 5.6, 6.4, 0.95, { fill: C.mintBg, line: 'BBF7D0', shadow: false });
    text(slide, 'Secret handling', 0.84, 5.7, 2.0, 0.24, {
      size: 10.8,
      bold: true,
      color: C.primary,
    });
    text(
      slide,
      '.env and playwright/.auth/ are gitignored, excluded from the submission ZIP, and absent from docs, report screenshots, logs, and slides.',
      0.84,
      5.96,
      5.95,
      0.48,
      { size: 10.1, color: C.body, lineSpacing: 1.04 }
    );

    card(slide, 7.2, 1.5, 5.52, 2.35);
    text(slide, 'Authentication coverage — 9 tests', 7.42, 1.64, 5.1, 0.3, {
      size: 12.5,
      bold: true,
      color: C.primary,
    });
    bullets(
      slide,
      [
        'TC-01 valid login → /dashboard + Logout visible',
        'TC-02 invalid password · TC-03 empty login fields',
        'TC-07 forgot-password empty · TC-08 sign-up empty',
        'TC-04 / TC-05 / TC-34 protected routes redirect to /login',
        'TC-06 logout → /login; revisiting /dashboard redirects again',
      ],
      7.42,
      2.02,
      5.1,
      1.7,
      { size: 10.4, gap: 4 }
    );

    card(slide, 7.2, 4.0, 5.52, 2.55, { fill: C.amberBg, line: 'FCD34D' });
    text(slide, 'Logout isolation lesson', 7.42, 4.14, 5.1, 0.3, {
      size: 12.5,
      bold: true,
      color: C.amber,
    });
    text(
      slide,
      'Discovery: logout revokes the server-side session token. Running TC-06 in the shared authenticated state invalidated 24 parallel tests.',
      7.42,
      4.52,
      5.1,
      0.72,
      { size: 10.5, color: C.body, lineSpacing: 1.06 }
    );
    text(
      slide,
      'Fix: TC-06 moved to the unauthenticated project with its own fresh login/logout. The shared authenticated session stays valid for the other 25 tests.',
      7.42,
      5.34,
      5.1,
      0.86,
      { size: 10.5, color: C.body, lineSpacing: 1.06, bold: true }
    );
  }

  // ------------------------------------------------------------------ Slide 14
  {
    const slide = addContentSlide(
      pptx,
      'Test organization & coverage',
      '34 distinct application tests across every feature area',
      'Distribution by matrix module/feature area (9 groups, 34 tests) and mapping to the assignment’s A–D coverage categories.'
    );
    card(slide, 0.62, 1.5, 6.1, 4.65);
    text(slide, 'Application tests by module (34)', 0.84, 1.64, 5.6, 0.3, {
      size: 12.5,
      bold: true,
      color: C.primary,
    });
    const bars = [
      ['Authentication', 9],
      ['Settings (Account/Security/Data)', 6],
      ['Route Search & Planning', 5],
      ['Waste Data Analytics', 4],
      ['Error Handling / Route Planning', 3],
      ['Responsive Layout', 3],
      ['Route Actions / Collection Report', 2],
      ['Dashboard', 1],
      ['Error Handling / Dashboard', 1],
    ];
    const maxBar = 2.2;
    bars.forEach((bar, index) => {
      const y = 2.08 + index * 0.4;
      text(slide, bar[0], 0.84, y, 2.55, 0.24, {
        size: 9.7,
        color: C.body,
        valign: 'middle',
      });
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 3.45,
        y: y + 0.035,
        w: maxBar,
        h: 0.19,
        rectRadius: 0.3,
        fill: { color: 'E2E8F0' },
        line: { color: 'E2E8F0', width: 0 },
      });
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 3.45,
        y: y + 0.035,
        w: (bar[1] / 9) * maxBar,
        h: 0.19,
        rectRadius: 0.3,
        fill: { color: index === 0 ? C.primary : C.accent },
        line: { color: index === 0 ? C.primary : C.accent, width: 0 },
      });
      text(slide, String(bar[1]), 5.82, y, 0.5, 0.24, {
        size: 10.2,
        bold: true,
        color: C.primary,
        align: 'right',
        valign: 'middle',
      });
    });
    text(slide, 'Total: 34 tests · grouped from the matrix module summary (Settings tabs combined).', 0.84, 5.72, 5.65, 0.26, {
      size: 9.5,
      italic: true,
      color: C.muted,
    });

    card(slide, 6.92, 1.5, 5.8, 4.65);
    text(slide, 'Assignment coverage mapping (A–D)', 7.14, 1.64, 5.3, 0.3, {
      size: 12.5,
      bold: true,
      color: C.primary,
    });
    const cats = [
      ['A', 'Authentication & session handling', 'TC-01..TC-08, TC-34', 9, C.primary],
      ['B', 'Route search & planning', 'TC-09..TC-12, TC-15..TC-17, TC-30, TC-33', 9, C.blue],
      ['C', 'Route/trip details & actions', 'TC-13, TC-14 (Collection Report)', 2, C.amber],
      ['D', 'Account, history, responsive, error', 'TC-18..TC-29 (excl. TC-30), TC-31, TC-32', 14, C.primary2],
    ];
    cats.forEach((cat, index) => {
      const y = 2.12 + index * 0.92;
      card(slide, 7.12, y, 5.4, 0.8, { shadow: false });
      stepCircle(slide, 7.26, y + 0.2, 0.4, cat[0], { fill: cat[4], size: 12 });
      text(slide, cat[1], 7.8, y + 0.1, 3.65, 0.28, {
        size: 11,
        bold: true,
        color: C.primary,
      });
      text(slide, cat[2], 7.8, y + 0.38, 3.7, 0.3, {
        size: 9.6,
        color: C.muted,
        fontFace: MONO,
      });
      pill(slide, 11.55, y + 0.22, 0.78, 0.36, String(cat[3]), {
        fill: C.mint,
        color: C.primary,
        size: 11,
      });
    });

    card(slide, 0.62, 6.3, 12.1, 0.55, { fill: C.primary, line: C.primary, shadow: false });
    text(
      slide,
      '34 distinct application tests + 1 setup test (excluded)  ·  13 spec files  ·  9 unauthenticated + 25 authenticated  ·  verify:tests guards sequential IDs',
      0.84,
      6.38,
      11.66,
      0.38,
      { size: 10.8, bold: true, color: C.white, align: 'center', valign: 'middle' }
    );
  }

  // ------------------------------------------------------------------ Slide 15
  {
    const slide = addContentSlide(
      pptx,
      'Test case matrix',
      'docs/TEST_CASE_MATRIX.md — verified against real declarations',
      'Every application test has an ID, exact title, module, priority, real spec path, and technique notes.'
    );
    const rows = [
      headerRow(['Module / feature area', 'Test IDs', 'Count'], { align: 'left' }),
      [cell('Authentication', { bold: true, size: 10 }), cell('TC-01..TC-08, TC-34', { fontFace: MONO, size: 9.6 }), cell('9', { align: 'center', bold: true, size: 10 })],
      [cell('Dashboard', { bold: true, size: 10 }), cell('TC-18', { fontFace: MONO, size: 9.6 }), cell('1', { align: 'center', bold: true, size: 10 })],
      [cell('Route Search & Planning', { bold: true, size: 10 }), cell('TC-09..TC-12, TC-17', { fontFace: MONO, size: 9.6 }), cell('5', { align: 'center', bold: true, size: 10 })],
      [cell('Route Actions / Collection Report', { bold: true, size: 10 }), cell('TC-13, TC-14', { fontFace: MONO, size: 9.6 }), cell('2', { align: 'center', bold: true, size: 10 })],
      [cell('Error Handling / Route Planning', { bold: true, size: 10 }), cell('TC-15, TC-16, TC-33', { fontFace: MONO, size: 9.6 }), cell('3', { align: 'center', bold: true, size: 10 })],
      [cell('Error Handling / Dashboard', { bold: true, size: 10 }), cell('TC-32', { fontFace: MONO, size: 9.6 }), cell('1', { align: 'center', bold: true, size: 10 })],
      [cell('Waste Data Analytics', { bold: true, size: 10 }), cell('TC-19..TC-22', { fontFace: MONO, size: 9.6 }), cell('4', { align: 'center', bold: true, size: 10 })],
      [cell('Settings (Account / Security / Data)', { bold: true, size: 10 }), cell('TC-23..TC-28', { fontFace: MONO, size: 9.6 }), cell('6', { align: 'center', bold: true, size: 10 })],
      [cell('Responsive Layout', { bold: true, size: 10 }), cell('TC-29..TC-31', { fontFace: MONO, size: 9.6 }), cell('3', { align: 'center', bold: true, size: 10 })],
      [
        cell('Total application tests', { bold: true, fill: C.mint, color: C.primary, size: 10 }),
        cell('TC-01..TC-34', { fontFace: MONO, size: 9.6, fill: C.mint, color: C.primary, bold: true }),
        cell('34', { align: 'center', bold: true, fill: C.mint, color: C.primary, size: 10 }),
      ],
    ];
    addTable(slide, rows, {
      x: 0.62,
      y: 1.5,
      w: 8.0,
      colW: [2.75, 4.3, 0.95],
      rowH: [0.36, 0.38, 0.38, 0.38, 0.38, 0.38, 0.38, 0.38, 0.38, 0.38, 0.38],
      fontSize: 10.2,
      margin: 3.5,
    });
    card(slide, 0.62, 5.82, 8.0, 0.78, { fill: C.mintBg, line: 'BBF7D0', shadow: false });
    text(
      slide,
      'Fields: Test Case ID · exact title · module/feature area · priority · real spec path · technique/notes. Counts match the matrix’s Summary by module; the auth setup test is listed separately and excluded from numbering.',
      0.84,
      5.92,
      7.6,
      0.58,
      { size: 10.0, color: C.primary, lineSpacing: 1.04 }
    );

    infoCard(
      slide,
      8.82,
      1.5,
      3.9,
      1.55,
      'Matrix fields',
      'Test Case ID · Test Case Title\nModule / Feature Area · Priority\nSpec File Path · Technique / Notes',
      { bodySize: 10.4, titleSize: 12.2 }
    );
    infoCard(
      slide,
      8.82,
      3.2,
      3.9,
      1.55,
      'Automated checks',
      'verify:tests → 13 specs, 34 tests, 34 unique IDs, sequential from TC-01 → PASS\nverify:matrix → 34 rows = 34 declarations → PASS',
      { bodySize: 10.2, titleSize: 12.2, accent: C.blue }
    );
    infoCard(
      slide,
      8.82,
      4.9,
      3.9,
      1.7,
      'Location & governance',
      'docs/TEST_CASE_MATRIX.md\nutils/test-ids.ts formats titles as “TC-xx | title”.\nscripts/verify-matrix.mjs cross-checks ID, title, spec path, priority, module.',
      { bodySize: 10.2, titleSize: 12.2, accent: C.amber }
    );
  }

  // ------------------------------------------------------------------ Slide 16
  {
    const slide = addContentSlide(
      pptx,
      'Representative positive flows',
      'Two safe end-to-end paths through the application',
      'A live authentication flow and a mocked completed-operation flow that cancels without saving.'
    );
    const flows = [
      {
        x: 0.62,
        title: 'TC-01  ·  Live login → dashboard',
        fill: C.primary,
        steps: [
          ['Open login page', 'loginPage.goto() navigates to /login.'],
          ['Submit credentials', 'loginPage.login(env.testEmail, env.testPassword) fills placeholders and clicks Log In.'],
          ['Server session', 'Browser sends POST /api/Auth/login; server sets HttpOnly ecoroute_auth cookie.'],
          ['Assert redirect', 'expect(page).toHaveURL(/\\/dashboard/).'],
          ['Assert dashboard shell', 'Dashboard heading and Logout button are visible.'],
        ],
      },
      {
        x: 6.78,
        title: 'TC-13  ·  Collection Report cancel (mocked)',
        fill: C.blue,
        steps: [
          ['Mock boundary state', 'mockRouteStatus(Completed, true) + mockRouteHistoryNotFound() in the browser only.'],
          ['Open route planning', 'routePlanningPage.goto() → /route-planning.'],
          ['Open Collection Report', 'Click the Collection Report button, enabled because the mocked status is Completed.'],
          ['Assert dialog content', 'COLLECTION RECORDS and “No areas were found for this operation.” are visible.'],
          ['Cancel safely', 'Click Cancel → dialog hidden. Save Records is never clicked; no records saved.'],
        ],
      },
    ];
    flows.forEach((flow) => {
      card(slide, flow.x, 1.5, 5.94, 4.55);
      slide.addShape(pptx.ShapeType.roundRect, {
        x: flow.x + 0.02,
        y: 1.52,
        w: 5.9,
        h: 0.5,
        rectRadius: 0.06,
        fill: { color: flow.fill },
        line: { color: flow.fill, width: 0 },
      });
      text(slide, flow.title, flow.x + 0.2, 1.58, 5.55, 0.36, {
        size: 12.2,
        bold: true,
        color: C.white,
        valign: 'middle',
      });
      flow.steps.forEach((step, index) => {
        flowStep(slide, flow.x + 0.22, 2.25 + index * 0.7, 5.5, index + 1, step[0], step[1]);
      });
    });

    card(slide, 0.62, 6.22, 12.1, 0.62, { fill: C.mintBg, line: 'BBF7D0', shadow: false });
    text(
      slide,
      'TC-11 date picker: opens the calendar → verifies the current month → navigates next and previous month → selects the available day matching the displayed date → “Select date” hint disappears. Month labels are derived dynamically, never hardcoded.',
      0.84,
      6.3,
      11.66,
      0.46,
      { size: 10.3, color: C.primary, bold: true, valign: 'middle', lineSpacing: 1.03 }
    );
  }
}
