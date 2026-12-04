import test from 'node:test';
import assert from 'node:assert/strict';
import { MISSIONS, CATEGORIES } from '../src/data/missions.js';
import { SCAMS } from '../src/data/scams.js';
import { CARDS, KINDS } from '../src/data/blitz.js';
import * as game from '../src/data/game.js';
import {
  KEY, START_BALANCE, fresh, parse, recordMission, recordRead, recordBlitz, stats, earnedBadges, createStore, missionXp,
} from '../src/state/progress.js';

const walk = (x, path) => {
  if (!x || typeof x !== 'object') return;
  if ('ru' in x || 'kk' in x) {
    assert.ok(x.ru && x.kk, path);
    return;
  }
  for (const k of Object.keys(x)) walk(x[k], path + '.' + k);
};

test('game text has both languages', () => {
  walk(MISSIONS, 'missions');
  walk(SCAMS, 'scams');
  walk(CARDS, 'cards');
  for (const k of Object.keys(game)) walk(game[k], k);
});

test('there are at least 5 missions, each in a known category', () => {
  assert.ok(MISSIONS.length >= 5);
  for (const m of MISSIONS) {
    assert.ok(CATEGORIES.includes(m.cat), m.id);
    assert.ok(m.flags.length >= 3 && m.rules.length >= 2, m.id);
  }
});

test('mission graphs: every link exists, every node is reachable, both endings exist', () => {
  for (const m of MISSIONS) {
    const seen = new Set();
    const go = (id) => {
      const n = m.nodes[id];
      assert.ok(n, `${m.id}: missing node ${id}`);
      if (seen.has(id)) return;
      seen.add(id);
      if (n.end) {
        assert.ok(['safe', 'fail'].includes(n.end), `${m.id}.${id}`);
        if (n.end === 'fail') assert.ok(n.loss > 0 && n.lines.length, `${m.id}.${id}`);
        return;
      }
      const outs = [n.next, n.timeout, ...(n.me ?? []).map((c) => c.go)].filter(Boolean);
      assert.ok(outs.length, `${m.id}.${id} leads nowhere`);
      assert.ok(!(n.next && n.me), `${m.id}.${id} has both next and choices`);
      if (n.timer) {
        assert.ok(n.timer >= 15 && n.timer <= 20, `${m.id}.${id} timer`);
        assert.ok(n.timeout && n.me, `${m.id}.${id} timer needs choices and a timeout`);
      }
      for (const x of outs) go(x);
    };
    go('start');
    assert.deepEqual([...seen].sort(), Object.keys(m.nodes).sort(), m.id);
    const ends = Object.values(m.nodes).map((n) => n.end).filter(Boolean);
    assert.ok(ends.includes('safe') && ends.includes('fail'), m.id);
    assert.ok(Object.values(m.nodes).some((n) => n.timer), `${m.id} has no pressure timer`);
  }
});

test('every safe path is possible without a risky choice', () => {
  for (const m of MISSIONS) {
    const seen = new Set();
    const reach = (id) => {
      if (seen.has(id)) return false;
      seen.add(id);
      const n = m.nodes[id];
      if (n.end) return n.end === 'safe';
      if (n.next) return reach(n.next);
      return n.me.filter((c) => !c.risk).some((c) => reach(c.go));
    };
    assert.ok(reach('start'), m.id);
  }
});

test('scam base entries use real categories and missions', () => {
  const ids = MISSIONS.map((m) => m.id);
  for (const c of CATEGORIES) assert.ok(SCAMS.some((e) => e.cat === c), c);
  for (const e of SCAMS) {
    assert.ok(ids.includes(e.mission), e.id);
    assert.ok(CATEGORIES.includes(e.cat), e.id);
    assert.ok(e.flags.length >= 3, e.id);
  }
});

test('blitz: at least 12 cards, scam clues appear word for word', () => {
  assert.ok(CARDS.length >= 12);
  assert.ok(CARDS.some((c) => c.scam) && CARDS.some((c) => !c.scam));
  for (const c of CARDS) {
    assert.ok(KINDS.includes(c.kind), c.id);
    if (c.scam) assert.ok(c.clue, c.id);
    if (c.clue) for (const l of ['ru', 'kk']) assert.ok(c.body[l].includes(c.clue[l]), `${c.id} ${l}`);
  }
});

test('broken or foreign saved progress never throws and falls back to a fresh start', () => {
  for (const raw of [null, '', 'nope', '{', '[]', '42', '{"v":2}', '{"v":1,"missions":"x","read":5,"blitz":null}']) {
    assert.deepEqual(parse(raw), fresh(), String(raw));
  }
  const s = parse(JSON.stringify({ v: 1, missions: { drop: { res: 'fail', loss: 1e9 }, nope: { res: 'safe' }, job: { res: 'odd' } }, read: ['vote', 'vote', 'zzz'], blitz: { best: -5, correct: 3, combo: 9 }, seen: ['first', 'fake'] }));
  assert.deepEqual(s.missions, { drop: { res: 'fail', loss: START_BALANCE } });
  assert.deepEqual(s.read, ['vote']);
  assert.deepEqual(s.blitz, { best: 0, correct: 3, combo: 3 });
  assert.deepEqual(s.seen, ['first']);
});

test('a replay keeps the better result and gives the money back', () => {
  let s = recordMission(fresh(), 'drop', 'fail', 40000);
  assert.equal(stats(s).balance, START_BALANCE - 40000);
  s = recordMission(s, 'drop', 'saved');
  assert.equal(stats(s).balance, START_BALANCE);
  assert.ok(s.backedOut);
  s = recordMission(s, 'drop', 'fail', 40000);
  assert.equal(s.missions.drop.res, 'saved');
});

test('xp, index and badges are derived from progress', () => {
  const m = MISSIONS[0];
  assert.equal(missionXp(m, 'safe'), m.xp);
  assert.ok(missionXp(m, 'fail') < missionXp(m, 'saved'));
  let s = fresh();
  assert.equal(stats(s).index, 0);
  assert.deepEqual(earnedBadges(stats(s)), []);
  for (const x of MISSIONS) s = recordMission(s, x.id, 'safe');
  for (const e of SCAMS) s = recordRead(s, e.id);
  s = recordBlitz(s, { score: 400, correct: 12, combo: 3 });
  const st = stats(s);
  assert.equal(st.index, 100);
  assert.equal(st.rank.name.ru, 'Легенда Arbalma');
  assert.equal(st.balance, START_BALANCE);
  assert.ok(earnedBadges(st).length >= 6);
  assert.ok(game.BADGES.length >= 6);
});

test('store saves under the versioned key and survives blocked storage', () => {
  const mem = new Map();
  const storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v), removeItem: (k) => mem.delete(k) };
  const store = createStore(storage);
  const unlocked = store.update((s) => recordMission(s, 'drop', 'safe'));
  assert.ok(unlocked.includes('first') && unlocked.includes('antidrop'));
  assert.deepEqual(store.update((s) => s), []);
  assert.equal(JSON.parse(mem.get(KEY)).missions.drop.res, 'safe');
  assert.equal(createStore(storage).get().missions.drop.res, 'safe');
  store.reset();
  assert.equal(mem.has(KEY), false);

  const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); }, removeItem() { throw new Error('blocked'); } };
  const b = createStore(blocked);
  b.update((s) => recordRead(s, 'vote'));
  assert.deepEqual(b.get().read, ['vote']);
  b.reset();
});

test('every module import and the page use the same cache version', async () => {
  const { readFile, readdir } = await import('node:fs/promises');
  const { sep } = await import('node:path');
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const v = html.match(/src\/app\.js\?v=(\d+)/)[1];
  assert.ok(html.includes(`style.css?v=${v}`), 'style.css version');
  const dir = new URL('../src/', import.meta.url);
  for (const f of await readdir(dir, { recursive: true })) {
    if (!f.endsWith('.js')) continue;
    const src = await readFile(new URL(f.split(sep).join('/'), dir), 'utf8');
    for (const [, spec] of src.matchAll(/from '(\.[^']+)'/g)) assert.ok(spec.endsWith(`.js?v=${v}`), `${f}: ${spec}`);
  }
});

test('intro line changes on every visit and survives junk in storage', async () => {
  const { LINES, nextLine } = await import('../src/intro.js');
  assert.equal(LINES.length, 3);
  for (let i = 0; i < LINES.length; i += 1) assert.equal(nextLine(String(i)), (i + 1) % LINES.length);
  for (const junk of [null, '', 'x', '-1', '9']) assert.ok(nextLine(junk) >= 0 && nextLine(junk) < LINES.length);
});

test('welcome: every text in both languages, every figure sourced, verdicts follow the answers', async () => {
  const w = await import('../src/data/welcome.js');
  for (const k of ['WELCOME', 'FACTS', 'TEST', 'LAST_REPLY', 'VERDICTS']) walk(w[k], k);
  assert.ok(w.WELCOME.sources.length >= 1 && w.WELCOME.sources.every((s) => s.href.startsWith('https://')));
  for (const s of w.TEST) {
    assert.deepEqual(s.me.map((c) => c.score).sort(), [0, 1, 2]);
    if (s.reply) assert.equal(s.reply.length, 3);
  }
  assert.equal(w.verdictFor([2, 2, 2]), 'great');
  assert.equal(w.verdictFor([2, 1, 2]), 'mid');
  assert.equal(w.verdictFor([2, 2, 0]), 'bad');
  assert.equal(w.verdictFor([1, 1, 1]), 'mid');
});
