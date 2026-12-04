# Contributing to Arbalma

Thanks for helping students in Kazakhstan say no to fraud. Corrections to the Kazakh text, new real-world scam schemes and bug reports are the most useful contributions.

## Ways to help

- **Report a scheme.** Seen a new way scammers approach students? [Suggest a scheme](https://github.com/fonneyx/arbalma/issues/new?template=scheme.yml). Remove names, phone numbers, card numbers and links that point to real people.
- **Fix the language.** The Kazakh text is still a draft. Edits by fluent speakers are very welcome, in the files under `src/data` and `src/content.js`.
- **Report a bug.** Use the [bug report form](https://github.com/fonneyx/arbalma/issues/new?template=bug.yml) and include the device, browser and steps.

## Working on the code

The site is plain HTML, CSS and JavaScript modules, with no build step.

```bash
python -m http.server 8123   # http://localhost:8123
npm test                     # Node.js 24+
```

- Keep every user-facing text in both languages: `t('Русский', 'Қазақша')`.
- After changing anything in `src/` or `style.css`, raise the `?v=` cache version in `index.html` and every import. A test checks that they match.
- Never add trackers, analytics or third-party scripts. The page's Content Security Policy blocks them on purpose.
- All names, numbers and links inside scenarios must be invented.

## Pull requests

Keep each pull request to one change, describe what a student will see differently, and make sure `npm test` passes. By contributing you agree that your work is released under the [MIT License](LICENSE) and that you follow the [Code of Conduct](CODE_OF_CONDUCT.md).
