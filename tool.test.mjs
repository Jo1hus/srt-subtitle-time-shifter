import assert from 'node:assert/strict';
import { test } from 'node:test';
import { run, sample } from './tool.mjs';

test('handles representative input and rejects invalid input', () => {
  assert.match(run(sample.input, sample.extra), /00:00:01,250 --> 00:00:02,850/);
  assert.throws(() => run(sample.input, '-3000'), /Cue 1/);
});
