import test from 'node:test';
import assert from 'node:assert/strict';
import { SIGNS, rate } from '../src/checker.js';

test('any request for access is high risk on its own', () => {
  for (const x of SIGNS.filter((x) => x.core)) assert.equal(rate([x.id]).level, 'high', x.id);
});
test('pressure without a request for access is medium', () => {
  const pressure = SIGNS.filter((x) => !x.core).map((x) => x.id);
  for (const id of pressure) assert.equal(rate([id]).level, 'medium', id);
  assert.equal(rate(pressure).level, 'medium');
});
test('nothing marked is low', () => assert.deepEqual(rate([]), { level: 'low', picked: [] }));
test('unknown ids are ignored', () => assert.equal(rate(['nope']).level, 'low'));
