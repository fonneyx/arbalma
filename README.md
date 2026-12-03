# Arbalma

Arbalma («Арбалма», Kazakh for roughly "don't let yourself be lured") helps students say no when someone asks
for their bank card, SMS code or account, and act quickly if they have already agreed.

Student prototype for ORTAQ 2026, Digital safety track.

## What works

- Three request screens (card, code, money transfer) with ready replies
- "I already agreed": a step list based on what the student did
- "My friend is involved"
- A checklist for an unclear request
- A short practice chat with a pushy friend
- Russian and Kazakh

## Run

Needs Python (for a local server). Tests need Node.js.

```bash
python -m http.server 8123
npm test
```

Open http://localhost:8123.

## Privacy

There is no server, account or analytics. Answers are not stored; only the chosen language is. The page's security policy
blocks scripts from sending data (`connect-src 'none'`).

## Limits

- The Kazakh text is a draft and needs proofreading by a fluent speaker.
- The legal text needs review by a lawyer. The app does not replace a bank, the police or a lawyer.
- Not yet tested with students.
- We first built a keyword text checker. In our own check on 22 new messages (written by the same AI assistant that
  wrote the rules) it flagged 2 of 12 risky ones and 4 of 10 normal ones, so we replaced it with the checklist.

## Sources

- [Criminal Code of Kazakhstan, article 232-1](https://adilet.zan.kz/rus/docs/K1400000226)
- [Bank ombudsman's advice](https://bank-ombudsman.kz/czena-legkih-deneg-kak-obychnaya-podrabotka-mozhet-prevratit-cheloveka-v-droppera/)
- [antifraud.kz](https://antifraud.kz/)

## Use of AI

Claude (Anthropic) helped with research, code, tests and draft texts in both languages. The team is responsible for checking
the result.
