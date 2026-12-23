import fs from 'node:fs';
import path from 'node:path';

const testsDir = path.resolve(process.cwd(), 'tests/e2e');
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(fullPath);
    else if (entry.name.endsWith('.spec.ts')) files.push(fullPath);
  }
}

walk(testsDir);

const ids = [];
const owners = new Map();

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.matchAll(/testTitle\(\s*'(TC-\d{2})'/g);
  for (const match of matches) {
    const id = match[1];
    ids.push(id);
    if (owners.has(id)) {
      console.error(`Duplicate test ID ${id} in ${owners.get(id)} and ${file}`);
      process.exitCode = 1;
    }
    owners.set(id, file);
  }
}

ids.sort((a, b) => a.localeCompare(b));
const sequential = ids.every((id, index) => id === `TC-${String(index + 1).padStart(2, '0')}`);

console.log(`Spec files scanned: ${files.length}`);
console.log(`Application tests found: ${ids.length}`);
console.log(`Unique IDs: ${new Set(ids).size}`);
console.log(`Sequential from TC-01: ${sequential}`);

if (ids.length < 30) {
  console.error('FAIL: Expected at least 30 application tests.');
  process.exitCode = 1;
}
if (new Set(ids).size !== ids.length) {
  console.error('FAIL: Duplicate test IDs detected.');
  process.exitCode = 1;
}
if (!sequential) {
  console.error('FAIL: Test IDs are not sequential from TC-01.');
  process.exitCode = 1;
}

if (!process.exitCode) console.log('PASS: Test ID governance checks passed.');