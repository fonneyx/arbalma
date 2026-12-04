<div align="center">

# Arbalma

**Не поддавайся. Подумай. Скажи «нет».**

A training game that teaches students in Kazakhstan to spot fraud and money muling,<br>
and to say no when someone asks for their bank card, SMS code or account.

[![tests](https://github.com/fonneyx/arbalma/actions/workflows/tests.yml/badge.svg)](https://github.com/fonneyx/arbalma/actions/workflows/tests.yml)
![ORTAQ 2026](https://img.shields.io/badge/ORTAQ_2026-Digital_safety-c6f432?labelColor=16161b)
![Languages](https://img.shields.io/badge/languages-Русский_·_Қазақша-c6f432?labelColor=16161b)
![No build step](https://img.shields.io/badge/build-none-c6f432?labelColor=16161b)

![Four Arbalma screens in Russian: fraud figures for Kazakhstan, the fake bank security call, the scam-or-fine blitz, and the missions home](docs/screens.png)

</div>

> **Кратко по-русски.** Arbalma — обучающая веб-игра для студентов. Пять симуляций в мессенджере (аренда карты,
> «проголосуй за племянницу», фейковая подработка, звонок «службы безопасности банка», фейковый покупатель), база из
> 11 схем, 60-секундный блиц «скам или норм» и раздел «Помощь» с готовыми фразами для отказа и планом действий, если
> студент уже согласился. Работает на русском и казахском, без регистрации; прогресс хранится только на устройстве.

## Contents

- [The problem](#the-problem)
- [What it does](#what-it-does)
- [How it differs](#how-it-differs)
- [Testing plan](#testing-plan)
- [Run it locally](#run-it-locally)
- [How it is built](#how-it-is-built)
- [Privacy and security](#privacy-and-security)
- [Limits](#limits)
- [Sources](#sources)
- [Use of AI](#use-of-ai)
- [Team](#team)

## The problem

A "dropper" lets criminals move stolen money through their own bank account, often for a small payment. In October 2026
Kazakhstan's Financial Monitoring Agency reported
[1,073 cases and more than 13,000 student cards](https://www.zakon.kz/obshestvo/6534839-predlagayut-voznagrazhdenie-do-50-tys-tenge-v-afm-rasskazali-kak-studentov-vovlekayut-v-dropperstvo.html)
pulled into these schemes since the start of the year, with offers of up to 50,000 ₸. The agency said students then bring
in friends and classmates, so the hardest request to refuse often comes from someone you know. Passing your card or
account to others can bring criminal liability under
[article 232-1 of the Criminal Code](https://adilet.zan.kz/rus/docs/K1400000226).

## What it does

The loop: **learn the scheme → play the simulation → get a debrief and XP.**

The first visit opens with four sourced figures about fraud in Kazakhstan, then a short chat with a fake "recruiter".
Three answers later the student gets a verdict that explains each answer, and moves on to the missions.

| Part | What the student does |
|---|---|
| **Attack simulator** | Five branching chats in a messenger-style window, with typing indicators, bank notifications, link previews, fake payment pages and a 15–20 second reply timer when the pressure peaks. The scenarios: card rental for "crypto arbitrage", a Telegram account stolen through "vote for my niece", a fake marketplace job, a fake bank security call with "1414", and a fake buyer with a payment link. A wrong choice leads to a simulated consequence; every mission ends with a debrief of the red flags. The timer can be switched off. |
| **Missions and progress** | Ranks from Новичок to Легенда Arbalma, XP, a virtual balance that starts at 100 000 ₸, a security index and 8 achievements. Losing costs virtual money; replaying and refusing earns it back. |
| **Scam base** | 11 searchable schemes (dropping, phishing, social engineering, fake jobs, investments): how each one works, its red flags and real consequences, with a link to the matching mission. |
| **Blitz: scam or fine** | 60 seconds of quick cards (links, bank SMS, job offers, receipts, calls) with an x1–x3 combo. After each answer the clue that gives the scam away is highlighted. |
| **Help** | Replies ready to send when someone asks for a card, a code or a transfer; a step-by-step plan for "I already agreed"; advice for helping a friend who is involved; a checklist that rates a request; and a practice chat with a friend who keeps pushing. |

The game never shames. Every debrief says you can still back out at any step, even after saying yes.

## How it differs

Bank memos, videos and awareness campaigns tell students *what not to do*, and financial literacy quizzes check whether
they know the rules. Arbalma lets them *practise*: they answer a scammer themselves, under time pressure and from a
familiar voice, make mistakes with no real cost, and see exactly which signal they missed. The scenarios follow schemes
reported in Kazakhstan, including recruitment through friends, and the whole game works in Kazakh as well as Russian.

## Testing plan

Arbalma **has not been tested with students yet**, and we do not claim results we have not measured. The plan before the
ORTAQ final on 10 December 2026:

| When | What |
|---|---|
| 5 Dec | Anonymous quiz of 10 situations: how many schemes students recognise *before* playing |
| 6–8 Dec | 20–30 students play the missions and the blitz on their own phones for 15–20 minutes; voluntary, no names or card data |
| Right after | The same 10 situations, plus four questions: was it clear, was it realistic, what got in the way, would you recommend it |
| 8–9 Dec | Fix what students stumbled on most; a fluent speaker proofreads the Kazakh text |
| 10 Dec | Show recognition before and after, the feedback, and the list of changes |

## Run it locally

You need Python for a local server, and Node.js 24 or newer for the tests. There is nothing to install or build.

```bash
git clone https://github.com/fonneyx/arbalma.git
cd arbalma
python -m http.server 8123
```

Open <http://localhost:8123>. Run the tests with:

```bash
npm test
```

The site is plain static files, so any static host (GitHub Pages, Netlify, a university server) can serve it as is.

## How it is built

Plain HTML, CSS and JavaScript modules, with no framework, no build step and no package installs.

| Path | Purpose |
|---|---|
| [index.html](index.html) | The page and its Content Security Policy |
| [style.css](style.css) | All styles |
| [src/app.js](src/app.js) | Routes, tabs and the help screens |
| [src/ui.js](src/ui.js) | Language switching, element builder, icons |
| [src/modules](src/modules) | Status bar, missions, simulator, scam base, blitz, achievements, welcome screens |
| [src/data](src/data) | Missions, schemes, blitz cards, ranks and achievements, in both languages |
| [src/state](src/state) | Saved progress and everything derived from it: XP, rank, balance, index, achievements |
| [src/content.js](src/content.js) · [src/checker.js](src/checker.js) | Help screen texts, the practice chat, and the checklist with its risk rating |
| [src/intro.js](src/intro.js) · [src/globe.js](src/globe.js) | Opening splash and the dotted WebGL globe |
| [test](test) | Automated tests (`node --test`), run on every push by [GitHub Actions](.github/workflows/tests.yml) |
| [server](server) · [docs/api.md](docs/api.md) | Experimental API, not used by the website (`npm run server`) |

Third-party parts: [cobe](https://github.com/shuding/cobe) 2.1.0 (MIT) for the globe, copied into
[vendor/cobe](vendor/cobe), and the Inter, Onest and Unbounded fonts (SIL Open Font License), self-hosted in
[fonts](fonts).

Browsers cache the JavaScript modules, so `index.html` and every module import carry a version (`?v=28`). After changing
anything in `src/` or `style.css`, raise the number everywhere; a test fails if the versions do not match.

## Privacy and security

- No account, no analytics and no server of our own. Checklist and practice answers are never stored.
- The browser keeps only the chosen language, which opening line was shown last, and game progress
  (`arbalma_progress_v1` in localStorage). It stays on the device and can be reset from the Achievements tab.
- The Content Security Policy blocks scripts from sending anything over the network (`connect-src 'none'`).
- To report a vulnerability, see [SECURITY.md](SECURITY.md).

## Limits

- The Kazakh text is a draft and needs proofreading by a fluent speaker.
- The legal wording needs review by a lawyer. Arbalma does not replace a bank, the police or a lawyer.
- The mission and blitz scenarios are built from public descriptions of common schemes. All names, numbers and links in
  them are invented.
- An early keyword-based message checker flagged only 2 of 12 risky test messages and 4 of 10 normal ones, so we
  replaced it with a checklist.

## Sources

- [Financial Monitoring Agency on students and dropping, via zakon.kz](https://www.zakon.kz/obshestvo/6534839-predlagayut-voznagrazhdenie-do-50-tys-tenge-v-afm-rasskazali-kak-studentov-vovlekayut-v-dropperstvo.html) (October 2026)
- [Finprom on internet fraud in Kazakhstan, via 24.kz](https://24.kz/ru/news/economyc/787066-pochti-kazhdoe-chetvertoe-prestuplenie-v-kazakhstane-svyazano-s-internet-moshennichestvom-nazvany-tsifry) (August 2026)
- [Criminal Code of Kazakhstan, article 232-1](https://adilet.zan.kz/rus/docs/K1400000226)
- [Financial ombudsman: how a side job turns someone into a dropper](https://bank-ombudsman.kz/czena-legkih-deneg-kak-obychnaya-podrabotka-mozhet-prevratit-cheloveka-v-droppera/)
- [National Bank Anti-Fraud Centre](https://antifraud.kz/)

## Use of AI

Claude (Anthropic) helped with research, code, tests, design review and draft texts in both languages. Checks so far:
automated tests, a browser check of every screen, and reading article 232-1 at its source. The team reviews and is
responsible for everything in the project.

## Team

Built for [ORTAQ 2026 — Территория ответственности](https://ortaq.aues-promo.kz/), Digital safety track, by
[@fonneyx](https://github.com/fonneyx) and [@auezzhumagaliev](https://github.com/auezzhumagaliev).

Found a mistake or have an idea? [Open an issue](https://github.com/fonneyx/arbalma/issues).
