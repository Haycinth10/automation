import fs from 'node:fs';
import path from 'node:path';

const matrixPath = path.resolve(process.cwd(), 'docs/TEST_CASE_MATRIX.md');
const testsDir = path.resolve(process.cwd(), 'tests/e2e');

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(fullPath));
    else if (entry.name.endsWith('.spec.ts')) files.push(fullPath);
  }
  return files;
}

const specFiles = walk(testsDir);
const declarations = new Map();
const duplicateDeclarations = [];

for (const file of specFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const relative = path.relative(process.cwd(), file).replace(/\\/g, '/');
  for (const match of content.matchAll(/testTitle\(\s*'(TC-\d{2})',\s*'([^']+)'\s*\)/g)) {
    const id = match[1];
    if (declarations.has(id)) duplicateDeclarations.push(id);
    declarations.set(id, { title: match[2], file: relative });
  }
}

const matrixContent = fs.readFileSync(matrixPath, 'utf8');
const rows = new Map();
const errors = [];

for (const line of matrixContent.split(/\r?\n/)) {
  if (!line.startsWith('| TC-')) continue;
  const cells = line
    .split('|')
    .slice(1, -1)
    .map((cell) => cell.trim());
  const [id, title, moduleArea, priority, specPath] = cells;
  if (!/^TC-\d{2}$/.test(id)) {
    errors.push(`Invalid matrix test ID: ${id}`);
    continue;
  }
  if (rows.has(id)) errors.push(`Duplicate matrix row for ${id}`);
  rows.set(id, { title, moduleArea, priority, specPath });
}

const validPriorities = new Set(['High', 'Medium', 'Low']);

for (const [id, row] of rows) {
  const declaration = declarations.get(id);
  if (!declaration) {
    errors.push(`Matrix row ${id} has no matching test declaration`);
    continue;
  }
  if (row.title !== declaration.title) {
    errors.push(`${id} title mismatch:\n  matrix:      ${row.title}\n  declaration: ${declaration.title}`);
  }
  if (row.specPath !== declaration.file) {
    errors.push(`${id} spec path mismatch: matrix=${row.specPath} declaration=${declaration.file}`);
  }
  if (!row.moduleArea) errors.push(`${id} is missing module/feature area`);
  if (!validPriorities.has(row.priority)) errors.push(`${id} has invalid priority: ${row.priority}`);
}

for (const [id, declaration] of declarations) {
  if (!rows.has(id)) errors.push(`Declaration ${id} (${declaration.file}) is missing from the matrix`);
}

if (duplicateDeclarations.length > 0) {
  errors.push(`Duplicate test declarations: ${duplicateDeclarations.join(', ')}`);
}

console.log(`Matrix rows: ${rows.size}`);
console.log(`Test declarations: ${declarations.size}`);
console.log(`Spec files scanned: ${specFiles.length}`);

if (rows.size < 30) errors.push(`Expected at least 30 application tests, found ${rows.size}`);

if (errors.length > 0) {
  for (const error of errors) console.error(`FAIL: ${error}`);
  process.exitCode = 1;
} else {
  console.log('PASS: Matrix matches all actual test declarations (ID, title, spec path, priority, module).');
}
