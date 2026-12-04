# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: university students in Kazakhstan, 18 and older, reading Arbalma **ahead of time**, before anyone has asked them for anything. Typical setting: it is shown to them at a lecture or by a curator, and they explore it so they are ready to refuse.

Their job: learn to recognise a "dropper" pitch (a request for their bank card, account, SMS code, SIM, documents or a money transfer), have words ready to refuse, including refusing a friend, and know what to do if they already agreed.

The app also serves the in-the-moment case (someone just asked, or the student already said yes), but that is secondary to preparing ahead.

Near-term audience: the **ORTAQ 2026 jury** (Digital safety track). Right now Arbalma must convince the judges it is credible and useful. A real rollout to students is undecided.

## Product Purpose

Students are drawn into dropper schemes through people they know, often for a small payment, and then bring in classmates. Arbalma helps a student say no, even to a friend, and act fast if they already agreed.

Success, for now: the jury sees a credible, honest, useful prototype. Longer term (undecided): students who used it can recognise a pitch and refuse it.

## Positioning

Arbalma is about the **social** side of fraud, not the technical side. It treats refusing a friend as the hard part and gives ready-to-send replies for that moment. It also covers what most anti-fraud advice skips: what to do after you already said yes, and how to help a friend who is already involved without joining in.

## Operating Context

The home screen is a training game. Its loop is: learn the scheme → play the simulation → get a debrief and XP.

| Part | What it is |
|---|---|
| Missions | Rank, XP, a virtual balance (starts at 100 000 ₸) and a security index (0–100%) in a status bar. Five branching messenger simulations with typing, notifications, link previews and a 15–20 s reply timer under pressure. A failure shows a simulated consequence, and every mission ends with a debrief (red flags, defence rules) |
| Scam base | 11 schemes in 5 categories (dropping, phishing, social engineering, fake jobs, investments), searchable, each linked to a mission |
| Blitz | 60 s "scam or fine" cards with an x1–x3 combo and the clue highlighted after each answer |
| Achievements | 8 badges, unlocked from progress |

Replaying a mission keeps the best result and gives back virtual money lost earlier. The original flows below sit under «Помощь» (`#/help`).

Five situations, chosen from the help screen:

| Situation | What the student gets |
|---|---|
| Someone asks for a card, code, account or transfer | What is being asked, how it can hurt them, the law, and replies to copy |
| "I already agreed" | Steps chosen by what they did, a message to back out, a message for the bank |
| "My friend is involved" | How to help without joining in, and what to write |
| Not sure | A checklist that rates the request (high / medium / low) |
| Wants to practice | A scripted chat with a friend who keeps pushing; each line uses a named pressure tactic (trust, money, calm, guilt, rush) |

Evaluation context: ORTAQ 2026 submission (form answers in `submission/form-answers.md`), judged as a prototype with a presentation in Russian.

## Capabilities and Constraints

Binding:

- **No server, no data out.** No accounts, no analytics. The browser stores only the chosen language, the index of the last opening-splash line, and game progress (`arbalma_progress_v1` in localStorage, which the user can reset). The page CSP sets `connect-src 'none'` so scripts cannot send anything anywhere. Checklist and plan answers are never stored or sent.
- **Russian and Kazakh parity.** Every screen works fully in both languages. Neither is a second-class translation.
- **Calm, non-shaming tone.** Never scare or blame the student, including one who already agreed. "You can still back out at any step" framing.

Current facts, not declared binding:

- Plain HTML, CSS and JavaScript modules, no dependencies, no build step. Tests run on Node.js 24+ (`npm test`).
- All user-facing text is stored as `{ru, kk}` pairs: help screens in `src/content.js`, game content in `src/data/`. Text is inserted as text nodes, never as HTML.
- An experimental Node API exists in `server/` and is **not** connected to the website.

Terminology: "dropper" (дроппер) is a person whose account is used to move criminal money.

Undecided: real rollout to students, distribution channel, any pilot.

## Brand Commitments

- Name: **Arbalma** («Арбалма», Kazakh for roughly "don't let yourself be lured").
- Tagline: «Не поддавайся. Подумай. Скажи «нет».» / «Арбалма. Ойлан. Жоқ де.»
- Voice: direct, second person informal («ты» / «сен»), short sentences, calm.
- The page footer with the tagline and the disclaimer (prototype; does not replace a bank, the police or a lawyer; 102 or 112) was removed at the owner's request (4 Dec 2026). The texts remain in `src/content.js` as `UI.tagline` and `UI.disclaimer`.

## Evidence on Hand

- AFM (Kazakhstan financial monitoring agency), October 2026: 1,073 cases and more than 13,000 student cards since the start of the year; students bring in friends and classmates. Source linked in `README.md`.
- Criminal Code of Kazakhstan, article 232-1, read at source.
- Bank ombudsman's advice and the National Bank Anti-Fraud Centre (antifraud.kz), linked in `README.md`.
- Our own test of an earlier keyword message checker: on 22 new messages it flagged 2 of 12 risky and 4 of 10 normal ones, so it was replaced with the checklist.
- Screenshots: `docs/screens.png`.

Absences future work must not fabricate:

- **Not tested with students yet.** No user quotes, testimonials or usage numbers exist.
- No claim that Arbalma reduces crime.
- Kazakh text is a draft awaiting a fluent proofreader. Legal text awaits review by a lawyer.
- No partner universities, banks or endorsements.
- Mission, blitz and scam-base examples are composed from public descriptions of common schemes; every name, number and link in them is invented.

## Product Principles

1. **Honesty is the credibility.** State limits plainly; never overclaim impact, partners or evidence. The jury is judging credibility.
2. **The friend is the hard part.** Design for refusing someone you like, not for spotting a stranger.
3. **Nothing leaves the device.** Any new feature must work without a server, account or tracking.
4. **No shame, always a way back.** A student who already agreed is helped, never judged.
5. **Two languages, one product.** Kazakh and Russian get equal care in every change.
