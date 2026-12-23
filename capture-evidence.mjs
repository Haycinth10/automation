// Captures genuine screenshot evidence from the completed Playwright HTML report.
// - Serves playwright-report/ on 127.0.0.1 only (no external network exposure).
// - Never reads .env or playwright/.auth; only the generated report is captured.
// - Fails if the report is missing, shows failures/skips, or renders no tests.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from '@playwright/test';

const root = process.cwd();
const reportDir = path.resolve(root, 'playwright-report');
const evidenceDir = path.resolve(root, 'docs/evidence');
const reportIndex = path.join(reportDir, 'index.html');

if (!fs.existsSync(reportIndex)) {
  console.error('Missing playwright-report/index.html. Run "npm test" first so the report reflects the final run.');
  process.exit(1);
}
fs.mkdirSync(evidenceDir, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.zip': 'application/zip',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const relative = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const filePath = path.resolve(reportDir, relative);
  if (!filePath.startsWith(reportDir + path.sep) && filePath !== reportIndex) {
    res.writeHead(403);
    res.end('forbidden');
    return;
  }
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    res.writeHead(404);
    res.end('not found');
    return;
  }
  res.writeHead(200, {
    'Content-Type': MIME[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  fs.createReadStream(filePath).pipe(res);
});

function pngSize(filePath) {
  const buffer = fs.readFileSync(filePath);
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}/`;

const browser = await chromium.launch({ headless: true });
const captured = [];
let metadata;

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    colorScheme: 'light',
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  await page.goto(baseUrl, { waitUntil: 'load' });
  await page.getByPlaceholder('Search tests').waitFor({ state: 'visible' });

  const summaryLines = (await page.locator('body').innerText()).split('\n').map((line) => line.trim()).filter(Boolean);
  const joined = summaryLines.slice(0, 12).join(' | ');
  const readCount = (label) => {
    const match = joined.match(new RegExp(`${label}(\\d+)`));
    if (!match) throw new Error(`Could not read "${label}" count from report summary: ${joined}`);
    return Number(match[1]);
  };
  const counts = {
    all: readCount('All'),
    passed: readCount('Passed'),
    failed: readCount('Failed'),
    flaky: readCount('Flaky'),
    skipped: readCount('Skipped'),
  };
  const generatedAt = summaryLines.find((line) => /\d{1,2}\/\d{1,2}\/\d{4},? \d{1,2}:\d{2}:\d{2}\s?(AM|PM)/i.test(line)) ?? null;
  const totalTime = summaryLines.find((line) => /^Total time:/i.test(line))?.replace(/^Total time:\s*/i, '') ?? null;

  const titleLinks = page.locator('a[href^="#?testId="] .test-file-title');
  const titles = await titleLinks.allInnerTexts();
  const uniqueTitles = [...new Set(titles)];

  if (counts.all === 0 || counts.passed === 0) {
    throw new Error(`Report does not show a passing run: ${JSON.stringify(counts)}`);
  }
  if (counts.failed > 0 || counts.flaky > 0 || counts.skipped > 0) {
    throw new Error(`Refusing to capture evidence from a non-clean run: ${JSON.stringify(counts)}. Re-run "npm test".`);
  }
  if (counts.all !== counts.passed) {
    throw new Error(`Report count mismatch: all=${counts.all}, passed=${counts.passed}`);
  }
  if (uniqueTitles.length !== counts.passed) {
    throw new Error(`Report title count (${uniqueTitles.length}) does not match passed count (${counts.passed}).`);
  }

  const shot = async (fileName, description) => {
    const filePath = path.join(evidenceDir, fileName);
    await page.screenshot({ path: filePath, animations: 'disabled' });
    const size = pngSize(filePath);
    captured.push({ file: `docs/evidence/${fileName}`, description, ...size, bytes: fs.statSync(filePath).size });
    console.log(`Captured ${fileName} (${size.width}x${size.height})`);
  };

  // 1. Report overview: summary header + start of the test list.
  await page.evaluate(() => {
    const candidates = [document.scrollingElement, ...document.querySelectorAll('main, main *')];
    for (const el of candidates) {
      if (el && el.scrollHeight > el.clientHeight + 20) el.scrollTop = 0;
    }
  });
  await shot(
    'playwright-report-overview.png',
    'Top of the Playwright HTML report from the final run: summary counters and first test rows.'
  );

  // 2. Full test list: tall viewport shows every row of the grouped list.
  await page.setViewportSize({ width: 1440, height: 3300 });
  await page.waitForFunction(() => window.innerHeight >= 3300);
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    const scroller = document.querySelector('.htmlreport');
    if (scroller) scroller.scrollTop = 0;
    for (const el of document.querySelectorAll('main *')) {
      if (el.scrollHeight > el.clientHeight + 20 && el.clientHeight > 300) el.scrollTop = 0;
    }
  });
  await shot(
    'playwright-report-full-list.png',
    'Full Playwright HTML report list of all 35 tests from the final run at 1440x3300.'
  );

  // 3. Filtered mocked-scenario view (report search box is a real report feature).
  await page.setViewportSize({ width: 1440, height: 360 });
  await page.waitForFunction(() => window.innerHeight <= 380);
  const search = page.getByPlaceholder('Search tests');
  await search.fill('mocked');
  await page.waitForFunction((expected) => {
    const links = document.querySelectorAll('a[href^="#?testId="] .test-file-title');
    return links.length === expected;
  }, uniqueTitles.filter((title) => /mocked/i.test(title)).length);
  const mockedTitles = [...new Set(await titleLinks.allInnerTexts())];
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    for (const el of document.querySelectorAll('main *')) {
      if (el.scrollHeight > el.clientHeight + 20 && el.clientHeight > 300) el.scrollTop = 0;
    }
  });
  await shot(
    'playwright-report-mocked-filter.png',
    'Report filtered with the built-in search for "mocked" titles, showing the mocked-scenario tests and their durations.'
  );

  // 4. Individual test detail (steps and timings) for a representative mocked test.
  await search.fill('');
  await page.waitForFunction((expected) => {
    return document.querySelectorAll('a[href^="#?testId="] .test-file-title').length === expected;
  }, uniqueTitles.length);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForFunction(() => window.innerHeight === 900);
  await page.locator('a[href^="#?testId="]', { hasText: 'TC-13' }).first().click();
  await page.getByText('Test Steps', { exact: true }).waitFor({ state: 'visible' });
  await page.getByText('Executed in Worker', { exact: false }).waitFor({ state: 'visible' });
  const detailTitle = (await page.locator('h1, [class*="title"]').filter({ hasText: 'TC-13' }).first().innerText().catch(() => 'TC-13')).trim();
  await shot(
    'playwright-report-test-detail.png',
    'Detail view of TC-13 in the report: title, spec location, duration, and recorded test steps.'
  );

  const applicationTests = uniqueTitles.filter((title) => /TC-\d+\s*\|/.test(title)).length;
  const setupTests = uniqueTitles.filter((title) => /^Auth setup/.test(title)).length;
  if (applicationTests + setupTests !== uniqueTitles.length) {
    throw new Error(
      `Unexpected report titles: ${applicationTests} application + ${setupTests} setup != ${uniqueTitles.length} listed tests.`
    );
  }

  metadata = {
    capturedAt: new Date().toISOString(),
    sourceReport: 'playwright-report/index.html',
    reportGeneratedAt: generatedAt,
    reportTotalTime: totalTime,
    counts,
    totalListedTests: uniqueTitles.length,
    applicationTests,
    setupTests,
    mockedScenarioTitles: mockedTitles,
    detailScreenshotTest: detailTitle,
    screenshots: captured,
  };

  fs.writeFileSync(path.join(evidenceDir, 'report-metadata.json'), `${JSON.stringify(metadata, null, 2)}\n`, 'utf8');
  await context.close();
} finally {
  await browser.close();
  server.close();
}

console.log(`Report summary: ${metadata.counts.passed} passed / ${metadata.counts.failed} failed / ${metadata.counts.skipped} skipped (listed tests: ${metadata.totalListedTests})`);
console.log('Wrote docs/evidence/report-metadata.json and 4 report screenshots.');
