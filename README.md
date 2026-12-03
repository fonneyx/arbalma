# Arbalma

[![tests](https://github.com/fonneyx/arbalma/actions/workflows/tests.yml/badge.svg)](https://github.com/fonneyx/arbalma/actions/workflows/tests.yml)

**Не поддавайся. Подумай. Скажи «нет».**

Arbalma («Арбалма», Kazakh for roughly "don't let yourself be lured") helps students say no when someone asks for their
bank card, SMS code or account, and act quickly if they have already agreed.

Student prototype for **ORTAQ 2026**, Digital safety track. In Russian and Kazakh.

![Three Arbalma screens in Russian: the home screen, replies for refusing to lend a card, and the practice chat](docs/screens.png)

## The problem

A "dropper" lets criminals move money through their bank account, often for a small payment. In October 2026, Kazakhstan's
financial monitoring agency reported [1,073 cases and more than 13,000 student cards](https://www.zakon.kz/obshestvo/6534839-predlagayut-voznagrazhdenie-do-50-tys-tenge-v-afm-rasskazali-kak-studentov-vovlekayut-v-dropperstvo.html)
since the start of the year. It said students then bring in friends and classmates, so refusing a friend is part of the problem.

## What it does

| Situation | What the student gets |
|---|---|
| Someone asks for a card, a code or a money transfer | What is being asked, how it can hurt them, and replies ready to send |
| "I already agreed" | What to do right now, steps chosen by what they did, and messages to back out and to contact the bank |
| "My friend is involved" | How to help without joining in, and what to write |
| Not sure | A checklist that rates the request |
| Wants to practice | A short chat with a friend who keeps pushing |

## Run it

You need Python for a local server, and Node.js 24 or newer for the tests. There is nothing to install or build.

```bash
git clone https://github.com/fonneyx/arbalma.git
cd arbalma
python -m http.server 8123
```

Open http://localhost:8123. To run the tests:

```bash
npm test
```

The experimental API is optional, and the website does not use it. Start it with `npm run server`; see [docs/api.md](docs/api.md).

## How it is built

Plain HTML, CSS and JavaScript modules, with no dependencies. The experimental API uses only Node.js modules.

| File | Purpose |
|---|---|
| [index.html](index.html) | Page and its security policy |
| [src/app.js](src/app.js) | Screens and navigation |
| [src/content.js](src/content.js) | All text in both languages, and the practice chat |
| [src/checker.js](src/checker.js) | Checklist and its risk rating |
| [server](server) | Experimental API, not connected to the website |
| [test](test) | Automated tests |

## Privacy

The website uses no server of our own, no account and no analytics. Answers are not stored; only the chosen language is. The page's
security policy blocks scripts from sending data with web requests (`connect-src 'none'`).

## Limits

- The Kazakh text is a draft and needs proofreading by a fluent speaker.
- The legal text needs review by a lawyer. Arbalma does not replace a bank, the police or a lawyer.
- It has not been tested with students yet, and we do not claim that it reduces crime.
- We first built a keyword message checker. On 22 new messages, written by the same AI assistant that wrote the rules, it
  flagged 2 of 12 risky ones and 4 of 10 normal ones. We replaced it with the checklist.

## Sources

- [Criminal Code of Kazakhstan, article 232-1](https://adilet.zan.kz/rus/docs/K1400000226)
- [Bank ombudsman's advice](https://bank-ombudsman.kz/czena-legkih-deneg-kak-obychnaya-podrabotka-mozhet-prevratit-cheloveka-v-droppera/)
- [National Bank Anti-Fraud Centre](https://antifraud.kz/)

## Use of AI

Claude (Anthropic) helped with research, code, tests and draft texts in both languages. Checks so far: automated tests, a
browser check of every screen, and reading article 232-1 at its source. The team is responsible for the result.

## Team and contact

Maintained by [@fonneyx](https://github.com/fonneyx). Questions and mistakes: [open an issue](https://github.com/fonneyx/arbalma/issues).
For security problems, see [SECURITY.md](SECURITY.md).
