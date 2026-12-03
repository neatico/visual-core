import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { chartDrawingStyles, chartInkCoverage } from '../dist/index.js';

test('renderers and validators use the same stable chart drawing finishes', () => {
  const backend = createRequire(import.meta.url)('../dist/cjs/index.js');
  assert.deepEqual(chartDrawingStyles, ['standard', 'wireframe', 'sketch']);
  assert.deepEqual(backend.chartDrawingStyles, chartDrawingStyles);
  assert.equal(chartInkCoverage(), 1);
  assert.ok(chartInkCoverage('wireframe') < chartInkCoverage('sketch'));
  assert.ok(chartInkCoverage('sketch') < chartInkCoverage('standard'));
});
