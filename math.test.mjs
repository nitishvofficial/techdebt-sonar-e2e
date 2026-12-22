import assert from 'node:assert/strict';
import { test } from 'node:test';
import { add, parseCount } from './math.mjs';

test('add returns sum', () => {
  assert.equal(add(2, 3), 5);
});

test('parseCount parses base-10 integer string', () => {
  assert.equal(parseCount('42'), 42);
});
