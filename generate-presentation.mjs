import path from 'node:path';
import { pptx, resetPageNumber, TOTAL_SLIDES } from './presentation/theme.mjs';
import { buildSlidesA } from './presentation/slides-a.mjs';
import { buildSlidesB } from './presentation/slides-b.mjs';
import { buildSlidesC } from './presentation/slides-c.mjs';

const results = {
  finalRun: '35 passed (34 app + 1 setup) · 0 failed · 0 skipped · exit 0 · 1.2m',
  stability: '103 passed (34 app × 3 + 1 setup) · 0 failed · 0 skipped · exit 0 · 4.8m',
  zipStatus: 'Verified: created, listed, extracted, and checked',
  statusLabel: 'READY FOR SUBMISSION',
};

resetPageNumber();
buildSlidesA();
buildSlidesB();
buildSlidesC(results);

const outputPath = path.resolve(process.cwd(), 'EcoRoute_Playwright_System_Documentation.pptx');
await pptx.writeFile({ fileName: outputPath });
console.log(`Wrote ${outputPath}`);
console.log(`Slides: ${TOTAL_SLIDES} (16:9 widescreen, native editable text/shapes/tables)`);
