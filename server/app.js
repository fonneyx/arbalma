// HTTP API. The contract is in docs/api.md.
import { createServer } from 'node:http';
import { createHash, timingSafeEqual } from 'node:crypto';
import * as c from '../src/content.js';
import { SIGNS } from '../src/checker.js';

export const EVENTS = ['home', 'ask_card', 'ask_code', 'ask_transfer', 'check', 'already', 'friend', 'practice'];
const MAX_BODY = 1024;
const PER_MINUTE = 300;
const ROUNDING = 5;

const CONTENT = {
  ui: c.UI, requests: c.REQUESTS, signs: SIGNS, done: c.DONE, now: c.NOW, steps: c.STEPS,
  changedMind: c.CHANGED_MIND, bankNote: c.BANK_NOTE, law: c.LAW, links: c.LINKS,
  friend: c.FRIEND, friendSays: c.FRIEND_SAYS, tricks: c.TRICKS, chat: c.CHAT,
};

const sha = (s) => createHash('sha256').update(s).digest();
const month = (ms) => new Date(ms).toLocaleDateString('sv-SE', { timeZone: 'Asia/Almaty' }).slice(0, 7);

class HttpError extends Error {
  constructor(status, code) { super(code); this.status = status; }
}

async function readJson(req) {
  const type = (req.headers['content-type'] ?? '').split(';')[0].trim().toLowerCase();
  if (type !== 'application/json') throw new HttpError(415, 'not_json');
  const parts = [];
  let size = 0;
  for await (const part of req) {
    size += part.length;
    if (size > MAX_BODY) throw new HttpError(413, 'too_large');
    parts.push(part);
  }
  try { return JSON.parse(Buffer.concat(parts).toString('utf8')); } catch { throw new HttpError(400, 'bad_json'); }
}

export function createApp({ store, allowedOrigin, statsToken = '', now = Date.now }) {
  // One limit for everyone, so no IP address has to be kept.
  let windowStart = 0;
  let used = 0;
  const overLimit = () => {
    if (now() - windowStart >= 60_000) { windowStart = now(); used = 0; }
    return ++used > PER_MINUTE;
  };

  const routes = {
    '/api/v1/health': { GET: () => [200, { ok: true }] },
    '/api/v1/content': { GET: () => [200, CONTENT] },
    '/api/v1/events': {
      POST: async (req) => {
        if (overLimit()) throw new HttpError(429, 'too_many');
        const body = await readJson(req);
        if (Object.keys(body ?? {}).join() !== 'event' || !EVENTS.includes(body.event)) throw new HttpError(400, 'unknown_event');
        store.add(month(now()), body.event);
        return [204];
      },
    },
    '/api/v1/stats': {
      GET: (req) => {
        if (statsToken.length < 16) throw new HttpError(503, 'stats_disabled');
        if (!timingSafeEqual(sha(req.headers.authorization ?? ''), sha('Bearer ' + statsToken))) throw new HttpError(401, 'unauthorized');
        const months = {};
        for (const { month: m, event, n } of store.all()) {
          const rounded = Math.floor(n / ROUNDING) * ROUNDING;
          if (rounded) (months[m] ??= {})[event] = rounded;
        }
        return [200, { rounding: ROUNDING, months }];
      },
    },
  };

  const server = createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Vary', 'Origin');
    if (req.headers.origin === allowedOrigin) res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    const send = (status, body) => {
      res.statusCode = status;
      if (body === undefined) return res.end();
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify(body));
    };
    try {
      const path = req.url.split('?')[0];
      const route = Object.hasOwn(routes, path) ? routes[path] : null;
      if (!route) throw new HttpError(404, 'not_found');
      const allow = [...Object.keys(route), 'OPTIONS'].join(', ');
      if (req.method === 'OPTIONS') {
        res.setHeader('Allow', allow);
        res.setHeader('Access-Control-Allow-Methods', allow);
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
        return send(204);
      }
      if (!Object.hasOwn(route, req.method)) {
        res.setHeader('Allow', allow);
        throw new HttpError(405, 'method_not_allowed');
      }
      send(...await route[req.method](req));
    } catch (e) {
      if (!(e instanceof HttpError)) console.error(e.message);
      if (e.status === 413) res.setHeader('Connection', 'close');
      send(e.status ?? 500, { error: e.status ? e.message : 'server_error' });
    }
  });
  server.requestTimeout = 10_000;
  server.headersTimeout = 5_000;
  return server;
}
