# Arbalma

[![tests](https://github.com/fonneyx/arbalma/actions/workflows/tests.yml/badge.svg)](https://github.com/fonneyx/arbalma/actions/workflows/tests.yml)

**Не поддавайся. Подумай. Скажи «нет».**

Arbalma («Арбалма», Kazakh for roughly "don't let yourself be lured") is a training game that teaches students to spot
fraud and money muling ("dropping") and to say no when someone asks for their bank card, SMS code or account. It also
helps them act quickly if they have already agreed.

The loop: **learn the scheme → play the simulation → get a debrief and XP.**

Student prototype for **ORTAQ 2026**, Digital safety track. In Russian and Kazakh.

![Three Arbalma screens in Russian: the home screen, replies for refusing to lend a card, and the practice chat](docs/screens.png)

## The problem

A "dropper" lets criminals move money through their bank account, often for a small payment. In October 2026, Kazakhstan's
financial monitoring agency reported [1,073 cases and more than 13,000 student cards](https://www.zakon.kz/obshestvo/6534839-predlagayut-voznagrazhdenie-do-50-tys-tenge-v-afm-rasskazali-kak-studentov-vovlekayut-v-dropperstvo.html)
since the start of the year. It said students then bring in friends and classmates, so refusing a friend is part of the problem.

## What it does

On every visit a dotted 3D globe appears first, then the splash shows the logo, the ARBALMA wordmark and one line that changes each time: «Tek özıñe sen», «eşkımge senbe.», «aldanyp qalma». A tap or any key skips it. The globe then moves behind the page and keeps turning.

Opening the site without an address then shows four sourced figures about fraud in Kazakhstan and a «Начать сейчас» button. It leads to a full-screen chat with a fake "recruiter": three answers, then a verdict with an explanation for each answer. If any answer gave something away, the button reads «Начать сейчас»; for clean or hesitant answers it reads «Попробовать». Both open the missions. The answers are not saved.

### Training

| Part | What the student does |
|---|---|
| **Missions** (home) | A status bar with rank (Новичок → Стажёр → Аналитик → Киберщит → Легенда Arbalma), XP, a virtual balance that starts at 100 000 ₸, and a security index from 0 to 100%. Five missions, each marked with its category, difficulty, XP and result |
| **Achievements** | 8 badges on their own tab that unlock automatically, with a progress bar and a reset button for local progress |
| **Attack simulator** | Five branching chats in a messenger-style window, with a typing indicator, bank and app notifications, link previews, fake payment pages, and a 15–20 second reply timer when the pressure peaks: card rental for "crypto arbitrage", a Telegram account stolen through "vote for my niece", a fake marketplace buyout job, a fake bank security call with "1414", and a fake buyer with a CVV payment link. A wrong choice leads to a simulated consequence (frozen account, police, lost money). Every mission ends with a debrief of red flags and defence rules |
| **Scam base** | 11 schemes you can search and filter (dropping, phishing, social engineering, fake jobs, investments). Each one explains how the scheme works, its red flags and its real consequences, and has a button that opens the matching mission |
| **Blitz: scam or fine** | 60 seconds of rapid cards (fake links, bank SMS, job offers, fake receipts, calls) with an x1/x2/x3 combo. After each answer the clue that gives the scam away is highlighted |

Losing in a mission costs virtual money. Replaying it and refusing gives the money back, and the best result counts. The
game never shames: every debrief says you can still back out at any step, even after saying yes.

### Help (the original Arbalma screens, under «Помощь»)

| Situation | What the student gets |
|---|---|
| Someone asks for a card, a code or a money transfer | What is being asked, how it can hurt them, and replies ready to send |
| "I already agreed" | What to do right now, steps chosen by what they did, and messages to back out and to contact the bank |
| "My friend is involved" | How to help without joining in, and what to write |
| Not sure | A checklist that rates the request |
| Wants to practice | A short chat with a friend who keeps pushing |

Everything works in Russian and Kazakh.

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

Plain HTML, CSS and JavaScript modules, with no build step and no package installs. One small library is copied into the repo: [cobe](https://github.com/shuding/cobe) 2.1.0 (MIT) for the WebGL globe, in [vendor/cobe](vendor/cobe). Fonts are self-hosted in [fonts](fonts) (SIL OFL). The experimental API uses only Node.js modules.

| File | Purpose |
|---|---|
| [index.html](index.html) | Page and its security policy |
| [style.css](style.css) | All styles |
| [src/app.js](src/app.js) | Routes, tabs and the help screens |
| [src/ui.js](src/ui.js) | Language, element builder, icons |
| [src/modules](src/modules) | Status bar, missions, simulator, scam base, blitz |
| [src/data](src/data) | Missions, scam base, blitz cards, ranks and achievements, in both languages |
| [src/state/progress.js](src/state/progress.js) | Saved progress and everything derived from it (XP, rank, balance, index, achievements) |
| [src/content.js](src/content.js) | Text of the help screens, and the practice chat |
| [src/checker.js](src/checker.js) | Checklist and its risk rating |

Browsers cache the JavaScript modules, so every module import and `index.html` carry a version (`?v=22`). After changing
anything in `src/` or `style.css`, raise the number everywhere; a test fails if the versions do not match.
| [server](server) | Experimental API, not connected to the website |
| [test](test) | Automated tests |

## Privacy

The website uses no server of our own, no account and no analytics. Checklist and plan answers are not stored. The browser
keeps only the chosen language, which opening line was shown last, and the game progress (`arbalma_progress_v1` in localStorage: mission results, schemes read,
blitz records). It stays on the device and can be reset from the home screen. The page's security policy blocks scripts
from sending data with web requests (`connect-src 'none'`).

## Limits

- The Kazakh text is a draft and needs proofreading by a fluent speaker.
- The legal text needs review by a lawyer. Arbalma does not replace a bank, the police or a lawyer.
- It has not been tested with students yet, and we do not claim that it reduces crime.
- The mission and blitz scenarios are made up from public descriptions of common schemes. All names, numbers and links in
  them are invented.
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
