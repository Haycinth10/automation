import {
  pptx,
  C,
  FONT,
  MONO,
  TOTAL_SLIDES,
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

function moduleCard(slide, x, y, w, h, title, route, body, accent) {
  card(slide, x, y, w, h);
  slide.addShape(pptx.ShapeType.rect, {
    x: x + 0.18,
    y: y + 0.2,
    w: 0.07,
    h: 0.3,
    fill: { color: accent },
    line: { color: accent, width: 0 },
  });
  text(slide, title, x + 0.34, y + 0.14, w - 0.5, 0.32, {
    size: 13,
    bold: true,
    color: C.primary,
    valign: 'middle',
  });
  text(slide, route, x + 0.34, y + 0.46, w - 0.5, 0.24, {
    size: 9.5,
    fontFace: MONO,
    color: C.accentText,
  });
  text(slide, body, x + 0.2, y + 0.76, w - 0.4, h - 0.86, {
    size: 10.5,
    color: C.body,
    lineSpacing: 1.08,
  });
}

function columnCard(slide, x, y, w, h, title, items, accent, opts = {}) {
  card(slide, x, y, w, h, { fill: opts.fill ?? C.white, line: opts.line ?? C.border });
  slide.addShape(pptx.ShapeType.rect, {
    x: x + 0.18,
    y: y + 0.2,
    w: 0.07,
    h: 0.32,
    fill: { color: accent },
    line: { color: accent, width: 0 },
  });
  text(slide, title, x + 0.34, y + 0.14, w - 0.5, 0.42, {
    size: 13.5,
    bold: true,
    color: C.primary,
    valign: 'middle',
  });
  bullets(slide, items, x + 0.2, y + 0.7, w - 0.38, h - 0.82, {
    size: opts.size ?? 10.8,
    gap: opts.gap ?? 6,
    lineSpacing: 1.05,
  });
}

function archBox(slide, x, y, w, h, title, body, opts = {}) {
  card(slide, x, y, w, h, {
    fill: opts.fill ?? C.white,
    line: opts.line ?? C.border,
    shadow: opts.shadow ?? true,
  });
  if (opts.bar) {
    slide.addShape(pptx.ShapeType.rect, {
      x: x + 0.14,
      y: y + 0.16,
      w: 0.06,
      h: Math.min(0.3, h - 0.3),
      fill: { color: opts.bar },
      line: { color: opts.bar, width: 0 },
    });
  }
  text(slide, title, x + (opts.bar ? 0.28 : 0.16), y + 0.1, w - (opts.bar ? 0.42 : 0.32), 0.32, {
    size: opts.titleSize ?? 12,
    bold: true,
    color: opts.titleColor ?? C.primary,
    fontFace: opts.titleFont ?? FONT,
    valign: 'middle',
  });
  text(slide, body, x + 0.16, y + 0.43, w - 0.32, h - 0.5, {
    size: opts.bodySize ?? 10.2,
    color: opts.bodyColor ?? C.body,
    lineSpacing: 1.05,
  });
}

function flowBox(slide, x, y, w, h, title, body, fill) {
  card(slide, x, y, w, h, { fill, line: fill });
  text(slide, title, x + 0.14, y + 0.16, w - 0.28, 0.5, {
    size: 12.5,
    bold: true,
    color: C.white,
    align: 'center',
    valign: 'middle',
  });
  text(slide, body, x + 0.14, y + 0.7, w - 0.28, h - 0.8, {
    size: 10,
    color: 'E5F3EB',
    align: 'center',
    lineSpacing: 1.06,
  });
}

export function buildSlidesA() {
  // ------------------------------------------------------------------ Slide 1
  {
    const slide = pptx.addSlide();
    slide.background = { color: '0B3B2E' };
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 9.2,
      y: -1.4,
      w: 5.8,
      h: 5.8,
      fill: { color: '166534', transparency: 35 },
      line: { color: '166534', width: 0 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 11.0,
      y: 3.9,
      w: 3.6,
      h: 3.6,
      fill: { color: '22C55E', transparency: 72 },
      line: { color: '22C55E', width: 0 },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.7,
      y: 0.72,
      w: 0.08,
      h: 0.34,
      fill: { color: '4ADE80' },
      line: { color: '4ADE80', width: 0 },
    });
    text(slide, 'SYSTEM DOCUMENTATION  ·  FINAL SUBMISSION', 0.92, 0.72, 8.5, 0.34, {
      size: 11.5,
      bold: true,
      color: '86EFAC',
      charSpacing: 1.4,
      valign: 'middle',
    });
    text(slide, 'EcoRoute Playwright', 0.7, 1.5, 11.8, 0.85, {
      size: 44,
      bold: true,
      color: C.white,
    });
    text(slide, 'E2E Automation Suite', 0.7, 2.32, 11.8, 0.85, {
      size: 44,
      bold: true,
      color: 'BBF7D0',
    });
    text(slide, 'Isolated Playwright + TypeScript end-to-end suite for https://ecorouteai.com', 0.72, 3.32, 11.5, 0.4, {
      size: 17,
      color: 'D1FAE5',
    });

    card(slide, 0.7, 4.05, 8.55, 1.72, {
      fill: '0F3D2E',
      line: '2F7A5B',
      shadow: false,
    });
    text(slide, 'PROJECT OBJECTIVE', 0.95, 4.24, 7.9, 0.26, {
      size: 10.5,
      bold: true,
      color: '86EFAC',
      charSpacing: 1.1,
    });
    text(
      slide,
      'Build a maintainable, isolated E2E suite with at least 30 distinct passing application tests, complete technical documentation, an accurate test-case matrix, an editable PowerPoint, genuine execution evidence, and a verified submission ZIP.',
      0.95,
      4.58,
      8.05,
      1.02,
      { size: 13, color: C.white, lineSpacing: 1.16 }
    );

    pill(slide, 0.7, 6.08, 2.75, 0.42, '34 application tests + 1 setup', {
      fill: '166534',
      color: 'DCFCE7',
      size: 10.5,
    });
    pill(slide, 3.6, 6.08, 3.35, 0.42, 'Playwright 1.66.1  ·  TypeScript  ·  Node.js', {
      fill: '166534',
      color: 'DCFCE7',
      size: 10.5,
    });
    pill(slide, 7.1, 6.08, 2.15, 0.42, '23 December 2026', {
      fill: '166534',
      color: 'DCFCE7',
      size: 10.5,
    });

    text(slide, 'Fresh rebuild  ·  Workspace: playwright-ecoroute  ·  No video recorded', 0.72, 6.92, 11.8, 0.26, {
      size: 9.5,
      color: '86EFAC',
    });
  }

  // ------------------------------------------------------------------ Slide 2
  {
    const slide = addContentSlide(
      pptx,
      'Application overview',
      'EcoRoute AI — waste-collection planning & monitoring',
      'Confirmed from the live application on 23 December 2026 with the local test account.'
    );
    card(slide, 0.62, 1.5, 12.1, 0.92);
    text(
      slide,
      'Live web app for Barangay Talamban, Cebu City, branded “EcoRoute AI — The Developers Company”. The suite validates six confirmed user-facing areas; the frontend behaves as an Angular SPA calling /api/* endpoints (inference).',
      0.82,
      1.64,
      11.7,
      0.66,
      { size: 12, lineSpacing: 1.12 }
    );

    const modules = [
      [
        'Authentication',
        '/login · /signup · /forgot-password',
        'Username/email + password login, show/hide password, Remember me, sign-up and reset forms, validation errors, logout.',
        C.accent,
      ],
      [
        'Dashboard',
        '/dashboard',
        'Summary cards (Previous Waste / Prediction / Routes / Vehicles), Waste Collection History 7-day controls, AI Insight fallback, Collection Map.',
        C.blue,
      ],
      [
        'Waste Data Analytics',
        '/waste-data',
        '17 predefined collection areas, waste-type filter, area search, historical empty state, Import Data (CSV) modal, Export CSV.',
        C.primary2,
      ],
      [
        'Route Planning',
        '/route-planning',
        'Date picker with month navigation, Start Operation / Operation Completed states, Collection Report, summary metrics, route search and empty table.',
        C.amber,
      ],
      [
        'Settings',
        '/settings/account · security · data-preferences',
        'Account details, Edit profile, Delete Account, password form validation, active sessions, data preferences and clear-data confirmation.',
        C.blue,
      ],
      [
        'Placeholders & gaps',
        'Sidebar · no route',
        'Monitoring (Soon) and Reports (Soon) are visibly unavailable. No eco scores, fastest/cheapest options, transport modes, or saved trips exist.',
        C.muted,
      ],
    ];
    const xs = [0.62, 4.72, 8.82];
    modules.forEach((m, index) => {
      const col = index % 3;
      const row = Math.floor(index / 3);
      moduleCard(slide, xs[col], 2.62 + row * 1.86, 3.9, 1.72, m[0], m[1], m[2], m[3]);
    });

    card(slide, 0.62, 6.32, 12.1, 0.5, { fill: C.mintBg, line: 'BBF7D0', shadow: false });
    text(
      slide,
      'Inspected account state: operation NotStarted · no route history · no waste records · 17 areas (only USC Talamban Campus active). Suggested non-existent features are documented as not applicable.',
      0.82,
      6.4,
      11.7,
      0.34,
      { size: 10.5, color: C.primary, bold: true, valign: 'middle' }
    );
  }

  // ------------------------------------------------------------------ Slide 3
  {
    const slide = addContentSlide(
      pptx,
      'Scope & boundaries',
      'What is automated, what is excluded, and what does not exist',
      'Safe, non-destructive coverage of real EcoRoute behavior — no invented features or production mutations.'
    );
    columnCard(
      slide,
      0.62,
      1.5,
      3.9,
      4.62,
      'Automated & verified',
      [
        'Authentication & session — 9 tests: valid/invalid/empty login, sign-up & forgot-password validation, protected redirects, logout.',
        'Route planning flows — 7 tests: empty state, search, date picker, mocked completed/not-started states, mocked errors.',
        'Collection Report actions — 2 tests: dialog content, disabled Save Records, safe cancel.',
        'Waste Data Analytics — 4 tests: headers, filter, area search, Import Data modal cancel.',
        'Settings — 6 tests: account details, edit-profile cancel, password empty validation, sessions, data-preferences dialog cancel.',
        'Dashboard — 1 live shell test; responsive & API-error resilience — 5 tests (390×844 mobile checks, mocked API errors, 1 mocked mobile status).',
      ],
      C.accent,
      { size: 10.4, gap: 5 }
    );
    columnCard(
      slide,
      4.72,
      1.5,
      3.9,
      4.62,
      'Deliberately excluded',
      [
        'Real Start Operation — would mutate production route state.',
        'Save Records, Confirm Import, Export CSV — no production writes or downloads.',
        'Save Changes, Update Password, Delete Account, Permanently clear data — dialogs opened and cancelled only.',
        'Direct database or backend access — not provided and not attempted.',
        'Video recording — permission not granted; video: off in every project.',
        'Populated route/history flows — account has no data; fabricating state would be unsafe.',
      ],
      C.red,
      { size: 10.6, gap: 6 }
    );
    columnCard(
      slide,
      8.82,
      1.5,
      3.9,
      4.62,
      'Suggested features — N/A',
      [
        'Eco scores — no eco-score concept appears in the UI or observed APIs.',
        'Fastest / cheapest route options — EcoRoute optimizes municipal waste-collection routes, not passenger choices.',
        'Transport modes — no passenger modes; the app manages collection areas and trucks.',
        'Saved trips — no saved-trip feature exists.',
        'History is only partially present: dashboard history panel and route-history endpoints exist, but the inspected account has no history. Empty states and controls are tested; populated history is not fabricated.',
      ],
      C.blue,
      { size: 10.6, gap: 6 }
    );

    card(slide, 0.62, 6.28, 12.1, 0.56, { fill: C.primary, line: C.primary, shadow: false });
    text(
      slide,
      'Safety principle: open and cancel dialogs, mock only deterministic boundary states in the browser, and never present a mocked response as proof that the real backend works.',
      0.84,
      6.36,
      11.66,
      0.4,
      { size: 11.2, bold: true, color: C.white, align: 'center', valign: 'middle' }
    );
  }

  // ------------------------------------------------------------------ Slide 4
  {
    const slide = addContentSlide(
      pptx,
      'Technology stack',
      'Tools, versions, and quality gates',
      'Lean dependency set — Playwright for execution, TypeScript for safety, Node scripts for verification and documentation.'
    );
    const rows = [
      headerRow(['Layer', 'Tool / version', 'Role in this project']),
      [
        cell('Language', { bold: true }),
        cell('TypeScript 5.9.2', { fontFace: MONO, size: 10 }),
        cell('Strict mode, noUnusedLocals/Parameters, CommonJS, noEmit typecheck.'),
      ],
      [
        cell('Runtime', { bold: true }),
        cell('Node.js v22.20.0 · npm 10.9.3', { fontFace: MONO, size: 9.5 }),
        cell('Runs Playwright, verification scripts, and documentation tooling.'),
      ],
      [
        cell('Test runner', { bold: true }),
        cell('@playwright/test 1.66.1', { fontFace: MONO, size: 10 }),
        cell('Chromium, 3 projects, list + HTML reporters, web-first assertions.'),
      ],
      [
        cell('Config / secrets', { bold: true }),
        cell('dotenv 17.2.3', { fontFace: MONO, size: 10 }),
        cell('Loads local .env only; required() fails fast without printing values.'),
      ],
      [
        cell('Docs tooling', { bold: true }),
        cell('pptxgenjs 4.0.1', { fontFace: MONO, size: 10 }),
        cell('Generates the editable 16:9 deck with native text, shapes, and tables.'),
      ],
      [
        cell('Verification', { bold: true }),
        cell('Node.js ESM scripts', { fontFace: MONO, size: 10 }),
        cell('verify-test-ids, verify-matrix, capture-evidence, generate-presentation.'),
      ],
      [
        cell('Target app', { bold: true }),
        cell('EcoRoute AI (live site)', { fontFace: MONO, size: 10 }),
        cell('Angular SPA (inferred) + /api/* backend; no direct database access.'),
      ],
    ];
    addTable(slide, rows, {
      x: 0.62,
      y: 1.5,
      w: 7.5,
      colW: [1.35, 2.15, 4.0],
      rowH: [0.4, 0.52, 0.52, 0.52, 0.52, 0.52, 0.52, 0.52],
      fontSize: 10.2,
      margin: 4,
    });
    card(slide, 0.62, 5.74, 7.5, 0.68, { fill: C.mintBg, line: 'BBF7D0', shadow: false });
    text(
      slide,
      'No database driver, no video tooling, and no secret values are bundled in the project or submission archive.',
      0.82,
      5.84,
      7.1,
      0.48,
      { size: 10.8, bold: true, color: C.primary, valign: 'middle' }
    );

    infoCard(
      slide,
      8.35,
      1.5,
      4.37,
      1.58,
      'Quality gates',
      'npm run typecheck → exit 0\nnpm run verify:tests → 34 unique sequential IDs\nnpm run verify:matrix → 34 rows ↔ 34 declarations\nnpx playwright test --list → 35 tests in 14 files',
      { bodySize: 10.4, titleSize: 12.5 }
    );
    infoCard(
      slide,
      8.35,
      3.22,
      4.37,
      1.58,
      'Evidence & docs',
      'List + HTML reporter refreshed by every full run\nFailure-only screenshots and error contexts\nStatic report screenshots under docs/evidence/\nEditable PPTX generated from project facts',
      { bodySize: 10.4, titleSize: 12.5, accent: C.blue }
    );
    infoCard(
      slide,
      8.35,
      4.94,
      4.37,
      1.6,
      'Security posture',
      'Credentials live only in local .env (gitignored)\nplaywright/.auth/ state is local and excluded\nDocs, slides, logs, and evidence contain no secrets\nvideo: off — no recording without permission',
      { bodySize: 10.4, titleSize: 12.5, accent: C.amber }
    );
  }

  // ------------------------------------------------------------------ Slide 5
  {
    const slide = addContentSlide(
      pptx,
      'Project structure',
      'Clean, scalable folder layout',
      'POM, fixtures, utilities, test data, specs, scripts, docs, and evidence in one self-contained workspace.'
    );
    card(slide, 0.62, 1.5, 7.55, 5.05, { fill: C.terminal, line: '1E4D3A', shadow: false });
    [C.red, C.amber, C.accent].forEach((color, index) => {
      slide.addShape(pptx.ShapeType.ellipse, {
        x: 0.86 + index * 0.24,
        y: 1.7,
        w: 0.13,
        h: 0.13,
        fill: { color },
        line: { color, width: 0 },
      });
    });
    text(slide, 'playwright-ecoroute/', 1.7, 1.62, 5.8, 0.3, {
      size: 11,
      bold: true,
      color: '86EFAC',
      fontFace: MONO,
    });
    codeBlock(
      slide,
      [
        { text: 'playwright-ecoroute/', color: 'FFFFFF', bold: true },
        { text: '├─ tests/', color: '86EFAC', bold: true },
        { text: '│  ├─ auth/auth.setup.ts          # login + save state (not counted)' },
        { text: '│  ├─ fixtures/index.ts           # typed Page Object fixtures' },
        { text: '│  └─ e2e/', color: '86EFAC' },
        { text: '│     ├─ auth/                    # TC-01..08, TC-34' },
        { text: '│     ├─ dashboard/               # TC-18' },
        { text: '│     ├─ routes/                  # TC-09..12, TC-15..17' },
        { text: '│     ├─ booking-or-trips/        # TC-13, TC-14' },
        { text: '│     └─ profile-or-settings/     # TC-19..33' },
        { text: '├─ pages/                         # 6 Page Objects' },
        { text: '├─ utils/                         # env, helpers, mocks, test IDs' },
        { text: '├─ test-data/                     # deterministic inputs & statuses' },
        { text: '├─ scripts/                       # verify + evidence + PPTX' },
        { text: '├─ docs/                          # docs, matrix, evidence/' },
        { text: '├─ playwright.config.ts           # 3 projects, timeouts, reporters' },
        { text: '├─ package.json / package-lock.json' },
        { text: '├─ tsconfig.json / .gitignore / .env.example' },
        { text: '└─ EcoRoute_Playwright_System_Documentation.pptx', color: 'BBF7D0' },
      ],
      0.9,
      2.08,
      7.05,
      4.25,
      { size: 10.3, spaceAfter: 3.2, lineSpacing: 1.02 }
    );

    infoCard(
      slide,
      8.37,
      1.5,
      4.35,
      1.5,
      'Scope in numbers',
      '13 spec files · 34 application tests\n1 auth setup test (excluded)\n6 Page Objects · 5 typed fixtures\n4 utility modules · 2 test-data files',
      { bodySize: 10.8, titleSize: 12.5 }
    );
    infoCard(
      slide,
      8.37,
      3.14,
      4.35,
      1.5,
      'Secrets & generated state',
      '.env — local credentials only, gitignored\nplaywright/.auth/state.json — local session state, gitignored\nplaywright-report/ — refreshed by final run\n_recon* scratch files archived outside project',
      { bodySize: 10.5, titleSize: 12.5, accent: C.amber }
    );
    infoCard(
      slide,
      8.37,
      4.78,
      4.35,
      1.77,
      'Workspace status',
      'Local folder, not a Git repository\nNo remote configured; nothing committed or pushed\nFinal submission ZIP built from this tree\nExcluded: .env, node_modules, auth state, scratch files',
      { bodySize: 10.5, titleSize: 12.5, accent: C.blue }
    );
  }

  // ------------------------------------------------------------------ Slide 6
  {
    const slide = addContentSlide(
      pptx,
      'System architecture',
      'From configuration to browser to opaque backend',
      'Three layers: Playwright orchestration, reusable test layer, and isolated browser contexts driving the live application.'
    );

    // Top row
    archBox(slide, 0.62, 1.55, 3.35, 1.08, 'playwright.config.ts', '3 projects · timeouts · reporters\nvideo: off · retries: 0', {
      fill: C.primary,
      line: C.primary,
      titleColor: C.white,
      bodyColor: 'D1FAE5',
      titleFont: MONO,
      titleSize: 11.5,
      bodySize: 9.8,
    });
    arrow(slide, pptx, 'right', 4.02, 1.93, 0.2, 0.3);
    archBox(slide, 4.27, 1.55, 4.1, 1.08, 'tests/ — specs + fixtures', '34 app tests + 1 setup test\nTyped POM fixtures injected per test', {
      fill: C.primary2,
      line: C.primary2,
      titleColor: C.white,
      bodyColor: 'D1FAE5',
      titleFont: MONO,
      titleSize: 11.5,
      bodySize: 9.8,
    });
    arrow(slide, pptx, 'right', 8.42, 1.93, 0.2, 0.3);
    archBox(slide, 8.67, 1.55, 4.05, 1.08, 'Chromium contexts', 'Isolated per test · storageState for authenticated\npage.route() mocks intercept /api/** in-browser', {
      fill: C.dark,
      line: C.dark,
      titleColor: C.white,
      bodyColor: 'E2E8F0',
      titleSize: 12,
      bodySize: 9.8,
    });

    // Column 1
    arrow(slide, pptx, 'down', 2.16, 2.7, 0.26, 0.22);
    archBox(slide, 0.62, 2.98, 3.35, 1.22, 'Projects', 'setup (1 worker) → writes storage state\nunauthenticated (9 tests, fresh contexts)\nauthenticated (25 tests, depends on setup)', {
      bar: C.accent,
      titleSize: 11.5,
      bodySize: 9.8,
    });
    arrow(slide, pptx, 'down', 2.16, 4.26, 0.26, 0.18);
    archBox(slide, 0.62, 4.5, 3.35, 1.05, 'Reporters & artifacts', 'list + html → playwright-report/\nfailure screenshot only · no video', {
      bar: C.accent,
      titleSize: 11.5,
      bodySize: 9.8,
    });

    // Column 2
    arrow(slide, pptx, 'down', 6.19, 2.7, 0.26, 0.22);
    archBox(slide, 4.27, 2.98, 4.1, 1.22, 'Page Objects (pages/)', 'BasePage → Login · Dashboard · RoutePlanning\nWasteData · Settings\nAccessible locators; actions return Promise<void>', {
      bar: C.blue,
      titleSize: 11.5,
      bodySize: 9.8,
    });
    arrow(slide, pptx, 'down', 6.19, 4.26, 0.26, 0.18);
    archBox(slide, 4.27, 4.5, 4.1, 1.05, 'Utilities & test data', 'env · helpers · route-planning-mocks · test-ids\ndeterministic inputs and status payloads', {
      bar: C.blue,
      titleSize: 11.5,
      bodySize: 9.8,
    });

    // Column 3
    arrow(slide, pptx, 'down', 10.56, 2.7, 0.26, 0.22);
    archBox(slide, 8.67, 2.98, 4.05, 1.22, 'EcoRoute AI SPA', 'https://ecorouteai.com\nClient-side routes: /login, /dashboard,\n/waste-data, /route-planning, /settings/*', {
      bar: C.amber,
      titleSize: 11.5,
      bodySize: 9.8,
    });
    arrow(slide, pptx, 'down', 10.56, 4.26, 0.26, 0.18);
    archBox(slide, 8.67, 4.5, 4.05, 1.05, '/api/* backend + data store', 'Opaque to tests; no direct DB access\nObserved endpoints only (see next slide)', {
      bar: C.amber,
      titleSize: 11.5,
      bodySize: 9.8,
    });

    card(slide, 0.62, 5.78, 12.1, 0.86, { fill: C.amberBg, line: 'FCD34D', shadow: false });
    text(slide, 'Isolation boundary', 0.84, 5.9, 2.0, 0.26, {
      size: 11,
      bold: true,
      color: C.amber,
    });
    text(
      slide,
      'page.route(...) fulfills mocked /api/** requests inside Chromium before they reach the network. Mocks never touch EcoRoute servers; live flows run unmocked wherever the account state allows.',
      0.84,
      6.16,
      11.66,
      0.4,
      { size: 10.8, color: C.body, lineSpacing: 1.05 }
    );
  }

  // ------------------------------------------------------------------ Slide 7
  {
    const slide = addContentSlide(
      pptx,
      'Data flow',
      'Browser → application → API → data store',
      'Only browser-visible traffic is observed; the production data store is opaque and never accessed directly.'
    );
    const boxes = [
      ['Playwright test', 'Node.js test body\nUI actions + web-first assertions', C.primary],
      ['Chromium context', 'Isolated per test\noptional storageState', C.primary2],
      ['EcoRoute AI SPA', 'https://ecorouteai.com\nAngular app (inferred)', C.blue],
      ['REST API /api/*', 'Auth · system · areas · vehicles\nwaste · routes · insights', C.amber],
      ['Data store(s)', 'Not accessible\nengine & schema unknown', C.dark],
    ];
    const boxX = [0.62, 3.09, 5.56, 8.03, 10.5];
    boxes.forEach((b, index) => {
      flowBox(slide, boxX[index], 1.55, 2.2, 1.5, b[0], b[1], b[2]);
      if (index < boxes.length - 1) {
        arrow(slide, pptx, 'right', boxX[index] + 2.24, 2.15, 0.2, 0.3);
      }
    });

    card(slide, 0.62, 3.35, 7.55, 3.2);
    text(slide, 'Observed browser-visible API surface', 0.84, 3.5, 7.1, 0.34, {
      size: 13,
      bold: true,
      color: C.primary,
    });
    codeBlock(
      slide,
      [
        { text: 'POST /api/Auth/login', color: C.primary, bold: true },
        { text: '     → sets HttpOnly ecoroute_auth cookie (path /api)' },
        { text: 'GET  /api/Onboarding/status · /api/system/time', color: C.primary, bold: true },
        { text: '     → server date in Asia/Manila (calendar “today”)' },
        { text: 'GET  /api/areas (17) · /api/Vehicles', color: C.primary, bold: true },
        { text: 'GET  /api/Waste?startDate=…&endDate=… · /api/Waste/report-upload-status', color: C.primary, bold: true },
        { text: 'GET  /api/ml/routes/operation/status/{date} · history/dates · history/{date}', color: C.primary, bold: true },
        { text: 'GET  /api/ml/insights?targetDate=…', color: C.primary, bold: true },
        { text: 'POST /api/ml/routes/operation/start', color: C.red, bold: true },
        { text: '     → NOT called by tests (would mutate production state)' },
      ],
      0.84,
      3.95,
      7.1,
      2.4,
      { size: 9.8, spaceAfter: 3.2, lineSpacing: 1.02, color: C.body }
    );

    card(slide, 8.37, 3.35, 4.35, 3.2, { fill: C.white });
    text(slide, 'Where route mocks fit', 8.59, 3.5, 3.9, 0.34, {
      size: 13,
      bold: true,
      color: C.primary,
    });
    bullets(
      slide,
      [
        'page.route("**/api/ml/routes/**") intercepts inside Chromium before the network.',
        'Deterministic 200 status, 404 history, and 500 error responses for TC-09..17, 30, 32, 33.',
        'Matrix notes flag every mocked test (only TC-12, TC-15, and TC-16 include the word “mocked” in their title); mocks prove UI behavior only, not the real backend.',
        'Live requests stay unmocked wherever the inspected account state supports the assertion.',
      ],
      8.59,
      3.95,
      3.95,
      2.4,
      { size: 10.4, gap: 6 }
    );
  }

  // ------------------------------------------------------------------ Slide 8
  {
    const slide = addContentSlide(
      pptx,
      'Database boundary',
      'What is confirmed, inferred, and unknown',
      'This repository is an external black-box UI automation suite — it contains no production database or schema.'
    );
    const cols = [
      {
        x: 0.62,
        title: 'Confirmed facts',
        fill: C.primary2,
        items: [
          'No production database, driver, schema, or migrations exist in this project.',
          'Automation validates rendered UI and browser-visible /api/* requests.',
          'Auth state is a local storageState file (HttpOnly cookie + localStorage), excluded from the ZIP.',
          'Project-owned data: test-data constants and page.route mocks only.',
          '17 predefined areas observed from /api/areas; only USC Talamban Campus active at inspection.',
          'Server date comes from /api/system/time (Asia/Manila).',
          'Logout revokes the server-side session (observed).',
        ],
      },
      {
        x: 4.72,
        title: 'Reasonable inferences (not verified)',
        fill: C.blue,
        items: [
          'Frontend is an Angular SPA — templates carry _ngcontent-* attributes and routing is client-side.',
          'Cloudflare edge/proxy plus RUM beacon (/cdn-cgi/rum) sit in front of the app.',
          'A server-side session store or token mechanism exists because logout revokes sessions.',
          'Backend modules align with URL prefixes: Auth, Waste, Areas/Vehicles, ML routes, Insights.',
          'Populated route-history rows likely map to UI columns (Route ID, Collection Areas, Vehicle, Predicted Waste, Stops, Distance, Status, ETA, Actions) — not observed.',
        ],
      },
      {
        x: 8.82,
        title: 'Unknown / inaccessible',
        fill: C.dark,
        items: [
          'Database engine, provider, schema, tables, constraints, indexes, and retention.',
          'Backend language/framework, hosting topology, ML model, and background jobs.',
          'Token format/signing, session TTL/expiry policy, and 2FA backend.',
          'Real populated shapes for route history, waste records, and AI insights.',
          'Operation status transitions when a live operation exists.',
          'Any direct database access path — none was provided or attempted.',
        ],
      },
    ];
    cols.forEach((col) => {
      card(slide, col.x, 1.5, 3.9, 4.55);
      slide.addShape(pptx.ShapeType.roundRect, {
        x: col.x + 0.02,
        y: 1.52,
        w: 3.86,
        h: 0.5,
        rectRadius: 0.06,
        fill: { color: col.fill },
        line: { color: col.fill, width: 0 },
      });
      text(slide, col.title, col.x + 0.16, 1.58, 3.58, 0.36, {
        size: 12.2,
        bold: true,
        color: C.white,
        align: 'center',
        valign: 'middle',
      });
      bullets(slide, col.items, col.x + 0.2, 2.2, 3.52, 3.7, {
        size: 10.2,
        gap: 6,
        lineSpacing: 1.04,
      });
    });

    card(slide, 0.62, 6.24, 12.1, 0.56, { fill: C.primary, line: C.primary, shadow: false });
    text(
      slide,
      'No database engine, schema, or table is invented here. “Unknown” means it cannot be verified from the browser or project files.',
      0.84,
      6.32,
      11.66,
      0.4,
      { size: 11.2, bold: true, color: C.white, align: 'center', valign: 'middle' }
    );
  }
}
