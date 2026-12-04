<p align="center">
  <img src="docs/logo.svg" width="96" height="96" alt="Arbalma shield logo">
</p>

<h1 align="center">Arbalma</h1>

<p align="center"><b>Не поддавайся. Подумай. Скажи «нет».</b></p>

<p align="center">A training game that teaches students in Kazakhstan to spot fraud and money muling, and to say no when someone asks for their bank card, SMS code or account.</p>

<p align="center"><a href="https://fonneyx.github.io/arbalma/"><b>Open the live demo</b></a> · works on any phone, no sign-up</p>

<p align="center">
  <a href="https://github.com/fonneyx/arbalma/actions/workflows/tests.yml"><img src="https://github.com/fonneyx/arbalma/actions/workflows/tests.yml/badge.svg" alt="tests"></a>
</p>

<p align="center">
  <img src="docs/screens.png" alt="Four Arbalma screens in Russian: fraud figures for Kazakhstan, a fake bank security call, the scam-or-fine blitz, and the missions home">
</p>


## Demo

<p align="center">
  <img src="docs/demo.gif" width="320" alt="Recording of the fake bank security call mission: the student answers, panics, reads out the SMS code, transfers the money and sees the debrief showing a loss of 80,000 tenge">
</p>

<p align="center">The fake bank security call mission, played the wrong way on purpose: answer the call, panic, read out the SMS code, move the money to a "safe account", then see the debrief.</p>

## Why

A **dropper** lets criminals move stolen money through their own bank account, often for a small fee. In 2026 Kazakhstan's Financial Monitoring Agency reported [1,073 cases and more than 13,000 student cards](https://www.zakon.kz/obshestvo/6534839-predlagayut-voznagrazhdenie-do-50-tys-tenge-v-afm-rasskazali-kak-studentov-vovlekayut-v-dropperstvo.html) pulled into these schemes, with offers of up to 50,000 ₸. Students then recruit friends and classmates, so the hardest "no" is often to someone you know. Handing over your card or account can bring criminal liability under [article 232-1 of the Criminal Code](https://adilet.zan.kz/rus/docs/K1400000226).

Bank memos and awareness campaigns tell students *what not to do*. **Arbalma lets them practise it**: they answer a scammer themselves, under time pressure, make mistakes at no cost, and see exactly which signal they missed.

## Features

### Attack simulator

Five branching chats in a messenger window: card rental for "crypto arbitrage", a Telegram account stolen through "vote for my niece", a fake marketplace job, a fake bank security call with "1414", and a fake buyer with a payment link. Typing indicators, bank notifications, fake payment pages and a reply timer (which can be switched off) make the pressure feel real. Every mission ends with a debrief of the red flags.

### Scam base

11 searchable schemes covering dropping, phishing, social engineering, fake jobs and investments. Each one explains how the scheme works, its red flags and real consequences.

### Blitz: scam or fine

60 seconds of quick cards (links, bank SMS, job offers, receipts, calls) with an x1–x3 combo. After each answer the clue that gives the scam away is highlighted.

### Progress

Ranks from Новичок to Легенда Arbalma, XP, a virtual balance, a security index and 8 achievements. Losing costs virtual money; replaying and refusing earns it back.

### Help

Replies ready to send when someone asks for a card, a code or a transfer; a step-by-step plan for "I already agreed"; advice for helping a friend who is involved; a checklist that rates a request; and a practice chat with a friend who keeps pushing.

The game never shames. Every debrief says you can still back out at any step, even after saying yes.

### How a mission works

```mermaid
flowchart LR
    A[Scammer writes or calls] --> B{Student replies}
    B -->|refuses, checks with the bank| C[Safe ending]
    B -->|hesitates| D[More pressure: timer, fake 1414, friend]
    D --> B
    B -->|gives card, code or money| E[Simulated loss]
    C --> F[Debrief: red flags and rules, XP]
    E --> F
```

## Quick start

No install, no build. You need Python to serve the files, and Node.js 24+ only for the tests.

```bash
git clone https://github.com/fonneyx/arbalma.git
cd arbalma
python -m http.server 8123   # then open http://localhost:8123
npm test                     # 32 tests
```

The site is plain static files, so GitHub Pages, Netlify or a university server can host it as is.

## Testing plan

Arbalma has **not been tested with students yet**. The plan before the ORTAQ final on 10 December 2026:

| When | What |
|---|---|
| 5 Dec | Anonymous 10-question quiz: how many schemes students recognise before playing |
| 6–8 Dec | 20–30 students play the missions and the blitz on their phones for 15–20 minutes |
| Right after | The same quiz, plus four questions on clarity, realism, problems and whether they would recommend it |
| 8–9 Dec | Fix what students stumbled on most; a fluent speaker proofreads the Kazakh text |
| 10 Dec | Present the before-and-after results, the feedback and the changes |

Taking part is voluntary and anonymous: no names, no card data.

## Privacy and security

- **No data leaves the device.** No accounts, no analytics, no cookies and no server of our own. Progress lives only in the browser's localStorage and can be reset from the Achievements tab.
- **Locked-down page.** A strict Content Security Policy allows only the site's own scripts, styles and fonts, and blocks every network request from scripts (`connect-src 'none'`).
- **No third-party code at runtime.** No CDNs or trackers. The one library ([cobe](https://github.com/shuding/cobe), MIT) is vendored, and no text is ever inserted as HTML.
- **Tested on every push** with GitHub Actions; Dependabot keeps the workflow pinned and up to date.

Found a vulnerability? Please report it privately, as described in [SECURITY.md](SECURITY.md).

<details>
<summary><b>Project structure</b></summary>

| Path | Purpose |
|---|---|
| [index.html](index.html) | The page and its Content Security Policy |
| [style.css](style.css) | All styles |
| [src/app.js](src/app.js) | Routes, tabs and the help screens |
| [src/modules](src/modules) | Missions, simulator, scam base, blitz, achievements, welcome screens |
| [src/data](src/data) | Missions, schemes, blitz cards, ranks and achievements in both languages |
| [src/state](src/state) | Saved progress and what is derived from it |
| [src/intro.js](src/intro.js) · [src/globe.js](src/globe.js) | Opening splash and the dotted WebGL globe |
| [test](test) | Automated tests (`node --test`) |
| [server](server) | Experimental API, not used by the website ([docs/api.md](docs/api.md)) |
| [docs](docs) | Product brief, design system, API contract, screenshots |

Browsers cache the modules, so `index.html` and every import carry a version (`?v=29`). Raise it everywhere after changing `src/` or `style.css`; a test fails if the versions do not match.

Fonts: Inter, Onest and Unbounded (SIL Open Font License), self-hosted in [fonts](fonts).

</details>

## Limits

- The Kazakh text is a draft awaiting a fluent speaker's proofreading, and the legal wording awaits a lawyer's review.
- Arbalma does not replace a bank, the police or a lawyer.
- All names, numbers and links in the scenarios are invented, based on public descriptions of common schemes.

## Sources

- [Financial Monitoring Agency on students and dropping](https://www.zakon.kz/obshestvo/6534839-predlagayut-voznagrazhdenie-do-50-tys-tenge-v-afm-rasskazali-kak-studentov-vovlekayut-v-dropperstvo.html), zakon.kz, October 2026
- [Finprom on internet fraud in Kazakhstan](https://24.kz/ru/news/economyc/787066-pochti-kazhdoe-chetvertoe-prestuplenie-v-kazakhstane-svyazano-s-internet-moshennichestvom-nazvany-tsifry), 24.kz, August 2026
- [Criminal Code of Kazakhstan, article 232-1](https://adilet.zan.kz/rus/docs/K1400000226)
- [Financial ombudsman: how a side job turns someone into a dropper](https://bank-ombudsman.kz/czena-legkih-deneg-kak-obychnaya-podrabotka-mozhet-prevratit-cheloveka-v-droppera/)
- [National Bank Anti-Fraud Centre](https://antifraud.kz/)

## Team

Built for [ORTAQ 2026 — Территория ответственности](https://ortaq.aues-promo.kz/) (Digital safety track) by [@fonneyx](https://github.com/fonneyx) and [@auezzhumagaliev](https://github.com/auezzhumagaliev).

Found a mistake, or know a scheme we should add? [Open an issue](https://github.com/fonneyx/arbalma/issues/new/choose) or read [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). Fonts are under the SIL Open Font License; [cobe](vendor/cobe/LICENSE) is under MIT.
