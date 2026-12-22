import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parsePrice } from './converter.mjs';

test('parsePrice parses decimal string', () => {
  assert.equal(parsePrice('12.50'), 12.5);
});
