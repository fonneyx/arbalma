// Progress lives only in this browser (localStorage). Nothing is sent anywhere.
// Everything shown (XP, rank, balance, index, badges) is derived from this small record,
// so a broken or old record can be repaired by dropping the bad parts.
import { MISSIONS } from '../data/missions.js?v=23';
import { SCAMS } from '../data/scams.js?v=23';
import { RANKS, BADGES } from '../data/game.js?v=23';

export const KEY = 'arbalma_progress_v1';
export const START_BALANCE = 100000;
export const READ_XP = 15;
const RES = ['fail', 'saved', 'safe'];
const SHARE = { safe: 1, saved: 0.7, fail: 0.3 };

export const fresh = () => ({ v: 1, missions: {}, read: [], blitz: { best: 0, correct: 0, combo: 1 }, backedOut: false, seen: [] });

const num = (x, max = 1e7) => (Number.isFinite(x) && x >= 0 ? Math.min(Math.floor(x), max) : 0);

// Keeps only what this version understands; never throws.
export function parse(raw) {
  let x;
  try { x = JSON.parse(raw); } catch { return fresh(); }
  if (!x || typeof x !== 'object' || x.v !== 1) return fresh();
  const s = fresh();
  const ids = new Set(MISSIONS.map((m) => m.id));
  if (x.missions && typeof x.missions === 'object') {
    for (const [id, r] of Object.entries(x.missions)) {
      if (ids.has(id) && r && RES.includes(r.res)) s.missions[id] = { res: r.res, loss: num(r.loss, START_BALANCE) };
    }
  }
  const scamIds = new Set(SCAMS.map((e) => e.id));
  if (Array.isArray(x.read)) s.read = [...new Set(x.read.filter((id) => scamIds.has(id)))];
  if (x.blitz && typeof x.blitz === 'object') {
    s.blitz = { best: num(x.blitz.best), correct: num(x.blitz.correct, 100), combo: Math.min(3, Math.max(1, num(x.blitz.combo, 3))) };
  }
  s.backedOut = x.backedOut === true;
  const badgeIds = new Set(BADGES.map((b) => b.id));
  if (Array.isArray(x.seen)) s.seen = [...new Set(x.seen.filter((id) => badgeIds.has(id)))];
  return s;
}

// The better result is kept, so replaying a mission can only help.
export function recordMission(s, id, res, loss = 0) {
  const old = s.missions[id];
  const next = { ...s, missions: { ...s.missions } };
  if (!old || RES.indexOf(res) >= RES.indexOf(old.res)) next.missions[id] = { res, loss: res === 'fail' ? num(loss, START_BALANCE) : 0 };
  if (res === 'saved') next.backedOut = true;
  return next;
}

export const recordRead = (s, id) => (s.read.includes(id) ? s : { ...s, read: [...s.read, id] });

export const recordBlitz = (s, { score, correct, combo }) => ({
  ...s,
  blitz: {
    best: Math.max(s.blitz.best, num(score)),
    correct: Math.max(s.blitz.correct, num(correct, 100)),
    combo: Math.max(s.blitz.combo, Math.min(3, num(combo, 3))),
  },
});

export const missionXp = (m, res) => Math.round(m.xp * SHARE[res]);

export function rankFor(xp) {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1].min) i += 1;
  return { i, rank: RANKS[i], next: RANKS[i + 1] ?? null };
}

export function stats(s) {
  const done = MISSIONS.filter((m) => s.missions[m.id]);
  const passedIds = done.filter((m) => s.missions[m.id].res !== 'fail').map((m) => m.id);
  const xp = done.reduce((sum, m) => sum + missionXp(m, s.missions[m.id].res), 0)
    + s.read.length * READ_XP + Math.floor(s.blitz.best / 10);
  const lost = done.reduce((sum, m) => sum + (s.missions[m.id].res === 'fail' ? s.missions[m.id].loss : 0), 0);
  const index = Math.round(60 * passedIds.length / MISSIONS.length
    + 20 * s.read.length / SCAMS.length
    + 20 * Math.min(1, s.blitz.correct / 12));
  return {
    xp,
    ...rankFor(xp),
    balance: Math.max(0, START_BALANCE - lost),
    index: Math.min(100, index),
    finished: done.length,
    passed: passedIds.length,
    passedIds,
    clean: done.filter((m) => s.missions[m.id].res === 'safe').length,
    missionTotal: MISSIONS.length,
    read: s.read.length,
    readTotal: SCAMS.length,
    blitzBest: s.blitz.best,
    blitzCorrect: s.blitz.correct,
    maxCombo: s.blitz.combo,
    backedOut: s.backedOut,
  };
}

export const earnedBadges = (st) => BADGES.filter((b) => b.test(st)).map((b) => b.id);

// storage: anything with getItem/setItem/removeItem; falls back to memory when blocked.
export function createStore(storage) {
  let state = fresh();
  try { state = parse(storage?.getItem(KEY)); } catch { /* storage blocked */ }
  const subs = new Set();
  const save = () => { try { storage?.setItem(KEY, JSON.stringify(state)); } catch { /* storage blocked or full */ } };
  return {
    get: () => state,
    // fn(state) returns the next state; returns badge ids unlocked by this change.
    update(fn) {
      state = fn(state);
      const unlocked = earnedBadges(stats(state)).filter((id) => !state.seen.includes(id));
      if (unlocked.length) state = { ...state, seen: [...state.seen, ...unlocked] };
      save();
      for (const f of subs) f(state, unlocked);
      return unlocked;
    },
    reset() {
      state = fresh();
      try { storage?.removeItem(KEY); } catch { /* storage blocked */ }
      for (const f of subs) f(state, []);
    },
    subscribe: (f) => { subs.add(f); return () => subs.delete(f); },
  };
}
