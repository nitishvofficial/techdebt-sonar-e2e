import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseLatencyMs } from './metrics.mjs';

test('parseLatencyMs parses base-10 integer string', () => {
  assert.equal(parseLatencyMs('250'), 250);
});
