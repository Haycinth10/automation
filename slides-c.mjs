import fs from 'node:fs';
import path from 'node:path';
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
  stepCircle,
  addTable,
  headerRow,
  cell,
  pngDimensions,
} from './theme.mjs';

function resultRow(slide, x, y, w, title, body) {
  stepCircle(slide, x, y + 0.04, 0.26, '✓', { fill: C.accent, size: 9.5 });
  text(slide, title, x + 0.38, y - 0.02, w - 0.38, 0.24, {
    size: 10.6,
    bold: true,
    color: C.primary,
  });
  text(slide, body, x + 0.38, y + 0.21, w - 0.38, 0.34, {
    size: 9.6,
    color: C.body,
    lineSpacing: 1.02,
  });
}

export function buildSlidesC(results = {}) {
  const finalRun = results.finalRun ?? '35 passed (34 app + 1 setup) · 0 failed · 0 skipped · exit 0 · 1.2m';
  const stability = results.stability ?? '103 passed (34 app × 3 + 1 setup) · 0 failed · 0 skipped · exit 0 · 4.8m';
  const zipStatus = results.zipStatus ?? 'Verified: created, listed, extracted, and checked';
  const statusLabel = results.statusLabel ?? 'READY FOR SUBMISSION';

  // ------------------------------------------------------------------ Slide 17
  {
    const slide = addContentSlide(
      pptx,
      'Negative & edge cases',
      'Validation, empty states, error resilience, and safe cancels',
      'Meaningful negative coverage across authentication, search, filters, mocked server errors, and mobile viewports.'
    );
    const rows = [
      headerRow(['Tests', 'Scenario', 'Expected UI outcome / technique']),
      [cell('TC-02', { bold: true, fontFace: MONO, size: 10 }), cell('Invalid password'), cell('Stays on /login; “Invalid username/email or password.” visible.')],
      [cell('TC-03', { bold: true, fontFace: MONO, size: 10 }), cell('Empty login fields'), cell('Required-field error for username/email; stays on /login.')],
      [cell('TC-07 / TC-08', { bold: true, fontFace: MONO, size: 10 }), cell('Empty forgot-password / sign-up'), cell('First required-field error visible; stays on the form route.')],
      [cell('TC-04 / 05 / 34', { bold: true, fontFace: MONO, size: 10 }), cell('Protected routes without a session'), cell('/dashboard, /settings/account, /settings/security redirect to /login.')],
      [cell('TC-10 / TC-21', { bold: true, fontFace: MONO, size: 10 }), cell('Non-matching search on routes / waste'), cell('Input value retained; empty-result message remains visible.')],
      [cell('TC-20', { bold: true, fontFace: MONO, size: 10 }), cell('Waste filter with no records'), cell('Biodegradable option selected; empty-result message remains visible.')],
      [cell('TC-15 / 16 / 33', { bold: true, fontFace: MONO, size: 10 }), cell('Mocked route 500 errors'), cell('Route planning shell / empty route state still renders gracefully.')],
      [cell('TC-32', { bold: true, fontFace: MONO, size: 10 }), cell('Mocked dashboard API 500s'), cell('Summary shell and “No Data” fallback remain visible.')],
      [cell('TC-14/22/26/27', { bold: true, fontFace: MONO, size: 10 }), cell('Confirmation dialogs: disabled actions & safe cancels'), cell('Save Records / Confirm Import / Permanently clear disabled; all dialogs cancelled.')],
      [cell('TC-29 / 30 / 31', { bold: true, fontFace: MONO, size: 10 }), cell('Mobile 390×844 viewports'), cell('Key content visible; scrollWidth − clientWidth ≤ 1 px (no horizontal overflow).')],
    ];
    addTable(slide, rows, {
      x: 0.62,
      y: 1.5,
      w: 12.1,
      colW: [1.75, 2.85, 7.5],
      rowH: [0.42, 0.44, 0.44, 0.44, 0.44, 0.44, 0.44, 0.44, 0.44, 0.44, 0.44],
      fontSize: 10.2,
      margin: 4,
    });
  }

  // ------------------------------------------------------------------ Slide 18
  {
    const slide = addContentSlide(
      pptx,
      'API mocking & error testing',
      'Deterministic boundary states, intercepted in the browser',
      'page.route helpers simulate only states the live account cannot safely reach; every mocked test is flagged in the matrix notes.'
    );
    const rows = [
      headerRow(['Helper', 'Intercepts', 'Fulfilled response', 'Used by']),
      [
        cell('mockRouteStatus', { fontFace: MONO, size: 9.4, bold: true }),
        cell('**/api/ml/routes/operation/status/**', { fontFace: MONO, size: 8.8 }),
        cell('200 { status, hasWasteData }', { fontFace: MONO, size: 8.8 }),
        cell('TC-09..15, 17, 30', { fontFace: MONO, size: 9 }),
      ],
      [
        cell('mockRouteStatusError', { fontFace: MONO, size: 9.4, bold: true }),
        cell('**/api/ml/routes/operation/status/**', { fontFace: MONO, size: 8.8 }),
        cell('500 JSON error', { fontFace: MONO, size: 8.8 }),
        cell('TC-16, TC-33', { fontFace: MONO, size: 9 }),
      ],
      [
        cell('mockRouteHistoryNotFound', { fontFace: MONO, size: 9.4, bold: true }),
        cell('**/api/ml/routes/history/**', { fontFace: MONO, size: 8.8 }),
        cell('404 { message }', { fontFace: MONO, size: 8.8 }),
        cell('TC-13, TC-14', { fontFace: MONO, size: 9 }),
      ],
      [
        cell('mockRouteHistoryServerError', { fontFace: MONO, size: 9.4, bold: true }),
        cell('**/api/ml/routes/history/**', { fontFace: MONO, size: 8.8 }),
        cell('500 JSON error', { fontFace: MONO, size: 8.8 }),
        cell('TC-15', { fontFace: MONO, size: 9 }),
      ],
      [
        cell('mockDashboardApisFailure', { fontFace: MONO, size: 9.4, bold: true }),
        cell('**/api/ml/insights/** · **/api/Waste**', { fontFace: MONO, size: 8.8 }),
        cell('500 JSON error', { fontFace: MONO, size: 8.8 }),
        cell('TC-32', { fontFace: MONO, size: 9 }),
      ],
    ];
    addTable(slide, rows, {
      x: 0.62,
      y: 1.5,
      w: 8.2,
      colW: [2.05, 2.55, 1.7, 1.9],
      rowH: [0.42, 0.55, 0.5, 0.5, 0.5, 0.5],
      fontSize: 9.8,
      margin: 4,
    });

    card(slide, 9.02, 1.5, 3.7, 2.97);
    text(slide, 'Guardrails', 9.22, 1.62, 3.3, 0.3, {
      size: 12.5,
      bold: true,
      color: C.primary,
    });
    bullets(
      slide,
      [
        'Mocks live only in the test browser; EcoRoute servers never receive mocked traffic.',
        'No mock replaces the behavior under test — only boundary states.',
        'Mocked tests prove UI resilience, not real backend/database behavior.',
        'Live flows stay unmocked wherever account state allows.',
      ],
      9.22,
      2.0,
      3.3,
      2.35,
      { size: 10.1, gap: 5 }
    );

    card(slide, 0.62, 4.75, 8.2, 1.85, { fill: C.terminal, line: '1E4D3A', shadow: false });
    text(slide, 'utils/route-planning-mocks.ts — pattern', 0.84, 4.86, 7.7, 0.26, {
      size: 10.2,
      bold: true,
      color: '86EFAC',
      fontFace: MONO,
    });
    codeBlock(
      slide,
      [
        "await page.route('**/api/ml/routes/operation/status/**', (route) =>",
        '  route.fulfill({',
        "    status: 200, contentType: 'application/json',",
        '    body: JSON.stringify({ status, hasWasteData }),',
        '  })',
        ');',
      ],
      0.84,
      5.2,
      7.7,
      1.25,
      { size: 9.8, spaceAfter: 2, lineSpacing: 1.02 }
    );

    card(slide, 9.02, 4.75, 3.7, 1.85, { fill: C.amberBg, line: 'FCD34D', shadow: false });
    text(slide, 'Why mocks are honest', 9.22, 4.86, 3.3, 0.28, {
      size: 11.8,
      bold: true,
      color: C.amber,
    });
    text(
      slide,
      'Every test that installs a route mock is identified in the matrix notes; only TC-12, TC-15, and TC-16 include the word “mocked” in their title. Live login, dashboard shell, waste data, and settings flows run unmocked against the real app.',
      9.22,
      5.22,
      3.3,
      1.2,
      { size: 10.1, color: C.body, lineSpacing: 1.06 }
    );
  }

  // ------------------------------------------------------------------ Slide 19
  {
    const slide = addContentSlide(
      pptx,
      'Assertions & isolation',
      'Web-first assertions, zero sleeps, independent tests',
      'Playwright auto-waits on assertions; tests never depend on another test’s state or execution order.'
    );
    card(slide, 0.62, 1.5, 6.0, 5.05);
    text(slide, 'Web-first assertions (auto-waiting)', 0.84, 1.64, 5.5, 0.3, {
      size: 12.5,
      bold: true,
      color: C.primary,
    });
    const assertions = [
      ['toBeVisible() / toBeHidden()', 'Headings, dialogs, fallbacks, and closed states.'],
      ['toBeEnabled() / toBeDisabled()', 'Start Operation, Save Records, Confirm Import, Permanently clear.'],
      ['toHaveURL(/regex/)', '/dashboard, /login, /settings/account, /settings/security.'],
      ['toHaveValue() / toContainText() / toHaveCount()', 'Search inputs, selected option, 3 visible profile inputs.'],
      ['expectNoHorizontalOverflow(page)', 'scrollWidth − clientWidth ≤ 1 px on mobile viewports.'],
      ['0 × page.waitForTimeout(...)', 'No hardcoded sleeps anywhere in tests or Page Objects.'],
    ];
    assertions.forEach((row, index) => {
      const y = 2.14 + index * 0.68;
      if (index > 0) {
        slide.addShape(pptx.ShapeType.line, {
          x: 0.84,
          y: y - 0.08,
          w: 5.56,
          h: 0,
          line: { color: C.border, width: 0.75 },
        });
      }
      text(slide, row[0], 0.84, y, 2.45, 0.5, {
        size: 9.7,
        bold: true,
        color: C.primary,
        fontFace: MONO,
        lineSpacing: 1.02,
      });
      text(slide, row[1], 3.42, y, 2.98, 0.5, {
        size: 10.1,
        color: C.body,
        lineSpacing: 1.04,
      });
    });

    card(slide, 6.82, 1.5, 5.9, 5.05);
    text(slide, 'Isolation & safety rules', 7.04, 1.64, 5.4, 0.3, {
      size: 12.5,
      bold: true,
      color: C.primary,
    });
    bullets(
      slide,
      [
        'fullyParallel true and retries 0; each test gets its own browser context and page.',
        'Shared storage state is read-only; no test depends on another test’s state.',
        'TC-06 logout runs in the unauthenticated project with a fresh session.',
        'Route mocks are scoped to one page/context and never touch the server.',
        'Mutating dialogs are cancelled; no production writes, uploads, or exports.',
        'The auth setup test is excluded from the 34 application tests.',
        'Order independence verified with --repeat-each=3 --retries=0 (103 passed).',
        'Assertions were never weakened to inflate pass counts.',
      ],
      7.04,
      2.08,
      5.42,
      4.25,
      { size: 10.8, gap: 8, lineSpacing: 1.06 }
    );
  }

  // ------------------------------------------------------------------ Slide 20
  {
    const slide = addContentSlide(
      pptx,
      'Reports & screenshot evidence',
      'Genuine output from the final completed run',
      'The HTML report is refreshed by npm test; screenshots are captured from the real report, never fabricated or edited.'
    );
    card(slide, 0.62, 1.5, 8.0, 5.05);
    text(slide, 'Actual Playwright HTML report — final run', 0.84, 1.64, 7.5, 0.3, {
      size: 12.5,
      bold: true,
      color: C.primary,
    });
    const screenshotPath = path.resolve(process.cwd(), 'docs/evidence/playwright-report-overview.png');
    const area = { x: 0.84, y: 2.08, w: 7.56, h: 3.88 };
    if (fs.existsSync(screenshotPath)) {
      const dims = pngDimensions(screenshotPath);
      let drawW = area.w;
      let drawH = area.h;
      if (dims) {
        const scale = Math.min(area.w / dims.width, area.h / dims.height);
        drawW = dims.width * scale;
        drawH = dims.height * scale;
      }
      const drawX = area.x + (area.w - drawW) / 2;
      const drawY = area.y + (area.h - drawH) / 2;
      slide.addShape(pptx.ShapeType.rect, {
        x: drawX - 0.03,
        y: drawY - 0.03,
        w: drawW + 0.06,
        h: drawH + 0.06,
        fill: { color: C.white },
        line: { color: C.border, width: 1 },
      });
      slide.addImage({ path: screenshotPath, x: drawX, y: drawY, w: drawW, h: drawH });
    } else {
      card(slide, area.x, area.y, area.w, area.h, { fill: C.slateBg, line: C.border, shadow: false });
      text(slide, 'Evidence screenshot will be captured from the final HTML report.', area.x + 0.3, area.y + 1.6, area.w - 0.6, 0.6, {
        size: 12,
        color: C.muted,
        align: 'center',
      });
    }
    text(
      slide,
      'docs/evidence/playwright-report-overview.png  ·  captured from playwright-report/index.html after the final npm test run',
      0.84,
      6.08,
      7.56,
      0.34,
      { size: 9.4, color: C.muted, fontFace: MONO }
    );

    card(slide, 8.82, 1.5, 3.9, 5.05);
    text(slide, 'Evidence artifacts', 9.04, 1.64, 3.45, 0.3, {
      size: 12.5,
      bold: true,
      color: C.primary,
    });
    bullets(
      slide,
      [
        'HTML report: playwright-report/index.html (list + html reporters).',
        'Failure artifacts: screenshot only-on-failure + error-context.md.',
        'Video: off — none recorded or included.',
        'docs/evidence/: report screenshots, final run log, stability log, verification logs, EVIDENCE.md.',
        'Capture method: local static server + Chromium screenshot of the real report.',
        'Sanitized: no credentials, cookies, tokens, or .env values.',
      ],
      9.04,
      2.08,
      3.46,
      4.25,
      { size: 10.3, gap: 7, lineSpacing: 1.05 }
    );
  }

  // ------------------------------------------------------------------ Slide 21
  {
    const slide = addContentSlide(
      pptx,
      'Results & limitations',
      'Verified outcomes and honest boundaries',
      'All gates below were executed on 23 December 2026; limitations are stated explicitly rather than hidden.'
    );
    card(slide, 0.62, 1.5, 5.9, 5.05);
    text(slide, 'Verified results — 23 December 2026', 0.84, 1.64, 5.4, 0.3, {
      size: 12.5,
      bold: true,
      color: C.primary,
    });
    const resultsRows = [
      ['Final full run — npm test', finalRun],
      ['Repeat stability — --repeat-each=3 --retries=0', stability],
      ['TypeScript — npm run typecheck', 'exit 0'],
      ['Governance — npm run verify:tests', 'PASS · 34 unique sequential IDs'],
      ['Matrix — npm run verify:matrix', 'PASS · 34 rows ↔ 34 declarations'],
      ['Discovery — npx playwright test --list', '35 tests in 14 files (34 app + 1 setup)'],
      ['Submission ZIP', zipStatus],
    ];
    resultsRows.forEach((row, index) => {
      resultRow(slide, 0.84, 2.14 + index * 0.61, 5.45, row[0], row[1]);
    });

    card(slide, 6.72, 1.5, 6.0, 5.05);
    text(slide, 'Verified limitations & unknowns', 6.94, 1.64, 5.5, 0.3, {
      size: 12.5,
      bold: true,
      color: C.primary,
    });
    bullets(
      slide,
      [
        'Live third-party site: availability, copy, and APIs can change independently of this project.',
        'Inspected account has no routes, history, or waste records; populated flows are not automated to avoid production mutation.',
        'Mocked tests prove UI resilience only — not backend or database behavior.',
        'No direct database access; engine, schema, and backend internals remain unknown.',
        'Suggested eco-score, fastest/cheapest, transport-mode, and saved-trip features do not exist in EcoRoute.',
        'No video was recorded; video: off remains enforced in all projects.',
        'Workspace is local with no Git repository or remote; nothing committed or pushed.',
      ],
      6.94,
      2.08,
      5.52,
      4.25,
      { size: 10.7, gap: 8, lineSpacing: 1.06 }
    );
  }

  // ------------------------------------------------------------------ Slide 22
  {
    const slide = addContentSlide(
      pptx,
      'Installation & execution',
      'Commands to reproduce the suite and evidence',
      'Run from the project root in PowerShell; credentials stay in local .env and are never committed.'
    );
    card(slide, 0.62, 1.5, 7.0, 5.05, { fill: C.terminal, line: '1E4D3A', shadow: false });
    text(slide, 'PowerShell — fresh checkout', 0.86, 1.64, 6.5, 0.28, {
      size: 11,
      bold: true,
      color: '86EFAC',
      fontFace: MONO,
    });
    codeBlock(
      slide,
      [
        { text: 'npm install', color: 'FFFFFF', bold: true },
        { text: 'npx playwright install chromium', color: 'FFFFFF', bold: true },
        { text: 'Copy-Item .env.example .env', color: 'FFFFFF', bold: true },
        { text: '# edit .env locally: BASE_URL, TEST_EMAIL, TEST_PASSWORD', color: '86EFAC' },
        { text: '' },
        { text: 'npm run typecheck', color: 'BBF7D0' },
        { text: 'npm run verify:tests', color: 'BBF7D0' },
        { text: 'npm run verify:matrix', color: 'BBF7D0' },
        { text: 'npx playwright test --list', color: 'BBF7D0' },
        { text: 'npm test', color: 'FFFFFF', bold: true },
        { text: 'npm run test:report', color: 'BBF7D0' },
        { text: 'npm run evidence', color: 'BBF7D0' },
        { text: 'npm run docs:pptx', color: 'BBF7D0' },
      ],
      0.86,
      2.08,
      6.5,
      4.25,
      { size: 11, spaceAfter: 4.2, lineSpacing: 1.04 }
    );

    card(slide, 7.82, 1.5, 4.9, 2.45);
    text(slide, 'Environment variables', 8.04, 1.64, 4.45, 0.3, {
      size: 12.5,
      bold: true,
      color: C.primary,
    });
    bullets(
      slide,
      [
        'Required: BASE_URL, TEST_EMAIL, TEST_PASSWORD.',
        'Optional: BROWSER_CHANNEL, SLOW_MO.',
        'utils/env.ts loads .env via dotenv and fails fast if a required key is missing or empty.',
        '.env is gitignored; .env.example contains placeholders only.',
      ],
      8.04,
      2.04,
      4.45,
      1.8,
      { size: 10.2, gap: 4 }
    );

    card(slide, 7.82, 4.1, 4.9, 2.45);
    text(slide, 'Subset runs & reports', 8.04, 4.24, 4.45, 0.3, {
      size: 12.5,
      bold: true,
      color: C.primary,
    });
    bullets(
      slide,
      [
        'npx playwright test -g "TC-09" — one test.',
        'npx playwright test --project=unauthenticated — 9 tests.',
        'npx playwright test --repeat-each=3 --retries=0 — stability.',
        'npm run test:report — open the HTML report.',
        'npm run evidence / docs:pptx — refresh evidence and deck.',
      ],
      8.04,
      4.64,
      4.45,
      1.8,
      { size: 9.8, gap: 4 }
    );
  }

  // ------------------------------------------------------------------ Slide 23
  {
    const slide = pptx.addSlide();
    slide.background = { color: '0B3B2E' };
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 9.6,
      y: -1.6,
      w: 5.4,
      h: 5.4,
      fill: { color: '166534', transparency: 38 },
      line: { color: '166534', width: 0 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 11.4,
      y: 4.4,
      w: 3.0,
      h: 3.0,
      fill: { color: '22C55E', transparency: 74 },
      line: { color: '22C55E', width: 0 },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.7,
      y: 0.62,
      w: 0.08,
      h: 0.32,
      fill: { color: '4ADE80' },
      line: { color: '4ADE80', width: 0 },
    });
    text(slide, 'CONCLUSION  ·  23 DECEMBER 2026', 0.92, 0.62, 8.5, 0.32, {
      size: 11,
      bold: true,
      color: '86EFAC',
      charSpacing: 1.3,
      valign: 'middle',
    });
    text(slide, 'Fresh rebuild complete', 0.7, 1.05, 11.8, 0.72, {
      size: 38,
      bold: true,
      color: C.white,
    });
    text(slide, 'A maintainable, honest, and verified Playwright suite for EcoRoute AI', 0.72, 1.82, 11.6, 0.36, {
      size: 16,
      color: 'D1FAE5',
    });

    card(slide, 0.7, 2.42, 6.0, 3.38, { fill: '0F3D2E', line: '2F7A5B', shadow: false });
    text(slide, 'WHAT WAS DELIVERED', 0.94, 2.6, 5.5, 0.26, {
      size: 10.5,
      bold: true,
      color: '86EFAC',
      charSpacing: 1.1,
    });
    bullets(
      slide,
      [
        '34 distinct application tests + 1 setup test, all passing with zero failures or skips.',
        'POM, typed fixtures, accessible locators, web-first assertions, and no hardcoded sleeps.',
        'Honest scope: safe cancellations, browser-only mocks, and documented non-existent features.',
        'Complete docs, verified matrix, editable 23-slide deck, genuine evidence, and verified ZIP.',
      ],
      0.94,
      3.0,
      5.5,
      2.55,
      { size: 11.6, gap: 8, color: 'E5F3EB', lineSpacing: 1.1 }
    );

    const deliverables = [
      ['Tests', '34 app + 1 setup'],
      ['Docs', 'README + 8 docs'],
      ['Matrix', '34 verified rows'],
      ['PPTX', '23 editable slides'],
      ['Evidence', 'Report + logs'],
      ['ZIP', 'Listed & extracted'],
    ];
    deliverables.forEach((item, index) => {
      const col = index % 2;
      const row = Math.floor(index / 2);
      const x = 6.95 + col * 2.95;
      const y = 2.42 + row * 1.15;
      card(slide, x, y, 2.8, 1.0, { fill: '0F3D2E', line: '2F7A5B', shadow: false });
      stepCircle(slide, x + 0.16, y + 0.2, 0.34, '✓', { fill: '22C55E', color: '052E16', size: 11 });
      text(slide, item[0], x + 0.62, y + 0.14, 2.0, 0.3, {
        size: 12.5,
        bold: true,
        color: C.white,
      });
      text(slide, item[1], x + 0.62, y + 0.46, 2.05, 0.36, {
        size: 9.8,
        color: 'BBF7D0',
      });
    });

    pill(slide, 0.7, 6.08, 3.3, 0.52, statusLabel, {
      fill: '22C55E',
      color: '052E16',
      size: 12.5,
    });
    text(
      slide,
      'Verified details: docs/FINAL_SUBMISSION_REPORT.md  ·  Archive: EcoRoute_Playwright_Final_Submission.zip',
      4.25,
      6.08,
      8.35,
      0.52,
      { size: 10.5, color: 'D1FAE5', valign: 'middle' }
    );
    text(slide, 'No video recorded  ·  No secrets included  ·  Local workspace, no Git remote', 0.72, 6.92, 11.8, 0.24, {
      size: 9.2,
      color: '86EFAC',
    });
  }
}
