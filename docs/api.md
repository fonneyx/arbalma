# Arbalma API, version 1

Experimental. **The website does not use it yet.** The contract is here so the UI can be built against it in parallel.

Base URL in development: `http://127.0.0.1:8787`. All responses are JSON. Errors look like `{"error": "unknown_event"}`.

## GET /api/v1/health

`200 {"ok": true}`

## GET /api/v1/content

All texts, taken from `src/content.js` and `src/checker.js`. A text is always `{"ru": "...", "kk": "..."}`.

```json
{
  "ui": { "homeTitle": { "ru": "...", "kk": "..." } },
  "requests": [{ "id": "card", "title": {}, "quote": {}, "what": {}, "risk": {}, "law": {}, "replies": [{}] }],
  "signs": [{ "id": "card", "core": true, "text": {}, "why": {} }],
  "done": [{ "id": "promised", "text": {} }],
  "now": [{}],
  "steps": [{ "when": ["card"], "text": {} }],
  "changedMind": {}, "bankNote": {}, "law": {},
  "links": [["adilet.zan.kz", "https://..."]],
  "friend": [{}], "friendSays": [{}],
  "tricks": { "trust": {} },
  "chat": { "start": { "trick": "trust", "say": {}, "me": [[{}, "why"]] } }
}
```

`law` inside a request is optional. A step without `when` is always shown. `changedMind` is shown if `promised` is picked, and
`bankNote` if `card` or `code` is picked. Chat nodes `refuse` and `agree` have `end` and `text` instead of `say` and `me`.

## POST /api/v1/events

Adds one to a monthly total. Send `Content-Type: application/json` and exactly one field:

```json
{ "event": "ask_card" }
```

Events: `home`, `ask_card`, `ask_code`, `ask_transfer`, `check`, `already`, `friend`, `practice`.

| Status | Meaning |
|---|---|
| 204 | Counted |
| 400 | `bad_json`, `unknown_event`, or any extra field |
| 413 | Body over 1 KB |
| 415 | Not JSON |
| 429 | More than 300 events a minute across all visitors |

The UI must ignore failures: help never depends on counting. It must also tell the student and ask before sending anything.

## GET /api/v1/stats

Needs `Authorization: Bearer <STATS_TOKEN>`. Never put this token in the website.

```json
{ "rounding": 5, "months": { "2026-12": { "ask_card": 15 } } }
```

Totals are rounded **down** to a multiple of 5, and 0 is left out, so one visit is not visible. `401` for a wrong token,
`503 stats_disabled` if the server has no token of at least 16 characters.

## What is stored

Month, event name and a number. No IP address, device, time, account, answer or text. The server writes no request log; a
hosting company may keep its own. Anyone can send false events, so totals are only a rough signal, not evidence.

## Settings

| Variable | Default |
|---|---|
| `PORT` | `8787` |
| `HOST` | `127.0.0.1` |
| `DB_FILE` | `data/arbalma.db` |
| `ALLOWED_ORIGIN` | `http://localhost:8123` |
| `STATS_TOKEN` | none, so statistics are off |
