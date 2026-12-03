import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createApp, EVENTS } from '../server/app.js';
import { openStore } from '../server/store.js';
import { REQUESTS } from '../src/content.js';

const TOKEN = 'test-token-for-tests-only';
const ORIGIN = 'http://localhost:8123';

async function start(t, options = {}) {
  const store = openStore(':memory:');
  const server = createApp({ store, allowedOrigin: ORIGIN, statsToken: TOKEN, ...options });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  t.after(() => new Promise((r) => { server.close(() => { store.close(); r(); }); server.closeAllConnections(); }));
  const base = `http://127.0.0.1:${server.address().port}/api/v1/`;
  const get = (path, headers) => fetch(base + path, { headers });
  const post = (body, headers = { 'Content-Type': 'application/json' }) =>
    fetch(base + 'events', { method: 'POST', headers, body: typeof body === 'string' ? body : JSON.stringify(body) });
  const stats = async () => (await get('stats', { Authorization: 'Bearer ' + TOKEN })).json();
  return { base, get, post, stats, store };
}

test('health and content', async (t) => {
  const { get } = await start(t);
  assert.deepEqual(await (await get('health')).json(), { ok: true });
  const content = await (await get('content')).json();
  assert.deepEqual(content.requests.map((r) => r.id), REQUESTS.map((r) => r.id));
  for (const key of ['ui', 'signs', 'done', 'now', 'steps', 'changedMind', 'bankNote', 'law', 'links', 'friend', 'friendSays', 'tricks', 'chat'])
    assert.ok(content[key], key);
});

test('every request screen has an event', () => {
  for (const r of REQUESTS) assert.ok(EVENTS.includes('ask_' + r.id), r.id);
});

test('totals are rounded down and small ones hidden', async (t) => {
  const { post, stats } = await start(t, { now: () => Date.parse('2026-12-03T10:00:00Z') });
  for (let i = 0; i < 7; i++) assert.equal((await post({ event: 'ask_card' })).status, 204);
  for (let i = 0; i < 4; i++) await post({ event: 'already' });
  assert.deepEqual(await stats(), { rounding: 5, months: { '2026-12': { ask_card: 5 } } });
});

test('the month follows Almaty time', async (t) => {
  const { post, store } = await start(t, { now: () => Date.parse('2026-12-31T20:00:00Z') });
  await post({ event: 'home' });
  assert.equal(store.all()[0].month, '2027-01');
});

test('bad events are refused and not stored', async (t) => {
  const { post, store } = await start(t);
  const json = { 'Content-Type': 'application/json' };
  for (const body of [{ event: 'x' }, { event: 'home', name: 'A' }, {}, [], 'null', '"home"', { event: ['home'] }, '{'])
    assert.equal((await post(body, json)).status, 400, JSON.stringify(body));
  assert.equal((await post({ event: 'home' }, { 'Content-Type': 'text/plain' })).status, 415);
  assert.equal((await post({ event: 'x'.repeat(2000) })).status, 413);
  assert.deepEqual(store.all(), []);
});

test('stats need the token and can be off', async (t) => {
  const { get } = await start(t);
  assert.equal((await get('stats')).status, 401);
  assert.equal((await get('stats', { Authorization: 'Bearer wrong' })).status, 401);
  const off = await start(t, { statsToken: '' });
  assert.equal((await off.get('stats', { Authorization: 'Bearer ' })).status, 503);
});

test('limit resets after a minute', async (t) => {
  let time = Date.parse('2026-12-03T10:00:00Z');
  const { post } = await start(t, { now: () => time });
  for (let i = 0; i < 300; i++) await post({ event: 'home' });
  assert.equal((await post({ event: 'home' })).status, 429);
  time += 60_000;
  assert.equal((await post({ event: 'home' })).status, 204);
});

test('only the site may read answers from a browser', async (t) => {
  const { base, get } = await start(t);
  assert.equal((await get('health', { Origin: ORIGIN })).headers.get('access-control-allow-origin'), ORIGIN);
  assert.equal((await get('health', { Origin: 'https://evil.example' })).headers.get('access-control-allow-origin'), null);
  const pre = await fetch(base + 'events', { method: 'OPTIONS', headers: { Origin: ORIGIN } });
  assert.equal(pre.status, 204);
  assert.match(pre.headers.get('access-control-allow-methods'), /POST/);
});

test('unknown paths and methods', async (t) => {
  const { get, base } = await start(t);
  assert.equal((await get('nope')).status, 404);
  assert.equal((await get('events')).status, 405);
  assert.equal((await fetch(base + 'content', { method: 'DELETE' })).status, 405);
});

test('totals survive a restart', () => {
  const dir = mkdtempSync(join(tmpdir(), 'arbalma-'));
  const file = join(dir, 'a.db');
  let s = openStore(file);
  s.add('2026-12', 'home');
  s.close();
  s = openStore(file);
  s.add('2026-12', 'home');
  assert.equal(s.all()[0].n, 2);
  s.close();
  rmSync(dir, { recursive: true });
});
