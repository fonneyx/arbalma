import test from 'node:test';
import assert from 'node:assert/strict';
import * as content from '../src/content.js';
import { SIGNS } from '../src/checker.js';

test('every text has both languages', () => {
  const walk = (x, path) => {
    if (!x || typeof x !== 'object') return;
    if ('ru' in x || 'kk' in x) assert.ok(x.ru && x.kk, path);
    for (const k of Object.keys(x)) walk(x[k], path + '.' + k);
  };
  for (const k of Object.keys(content)) walk(content[k], k);
  walk(SIGNS, 'signs');
});

test('chat: every choice leads to a node and all nodes are reachable', () => {
  const seen = new Set();
  const go = (id) => {
    assert.ok(content.CHAT[id], id);
    if (seen.has(id)) return;
    seen.add(id);
    for (const [, next] of content.CHAT[id].me ?? []) go(next);
  };
  go('start');
  assert.deepEqual([...seen].sort(), Object.keys(content.CHAT).sort());
});

test('plan conditions use real option ids', () => {
  const ids = content.DONE.map((d) => d.id);
  for (const s of content.STEPS) for (const w of s.when ?? []) assert.ok(ids.includes(w), w);
});

test('a promise alone gets a refusal step and no bank or police steps', () => {
  const ids = (picked) => content.stepsFor(picked).map((x) => x.when ?? ['always']).flat();
  assert.deepEqual(ids(['promised']), ['promised', 'always']);
  assert.ok(ids(['card']).includes('card'));
  assert.ok(!ids(['card']).includes('promised'));
});

test('each request screen has a matching sign', () => {
  for (const r of content.REQUESTS) assert.ok(SIGNS.some((x) => x.id === r.id && x.core), r.id);
});
