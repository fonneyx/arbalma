---
name: Arbalma
description: A pocket training console where students play fraud schemes inside a believable messenger and leave with the debrief.
colors:
  graphite-ground: "#0b0b0f"
  phone-ground: "#121217"
  graphite-card: "#2e2e38"
  graphite-raised: "#383843"
  hairline: "rgba(244, 244, 246, .09)"
  hairline-strong: "rgba(244, 244, 246, .17)"
  ink: "#f4f4f6"
  ink-soft: "#a1a1ac"
  caption: "#6b6b76"
  volt: "#c6ff3d"
  volt-hover: "#d8ff72"
  volt-ink: "#0b0b0f"
  volt-dim: "rgba(198, 255, 61, .13)"
  bait: "#ffb547"
  bait-ink: "#1a1000"
  bait-ground: "#2a1f0c"
  stop: "#ff6b7d"
  stop-ground: "#2a1216"
  ok: "#5ee2c4"
  ok-ground: "#0e2622"
  own-bubble: "#2c3610"
  own-bubble-edge: "#43531a"
  paper: "#eef1f5"
  paper-ink: "#14181e"
  paper-line: "#d4dae2"
typography:
  display:
    fontFamily: "Unbounded, \"Segoe UI Variable Display\", \"Segoe UI\", system-ui, sans-serif"
    fontSize: "clamp(1.7rem, 6.6vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  display-kk:
    fontFamily: "Onest, \"Segoe UI Variable Display\", \"Segoe UI\", system-ui, sans-serif"
    fontSize: "clamp(2rem, 8vw, 3.1rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Unbounded, \"Segoe UI Variable Display\", \"Segoe UI\", system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Inter, \"Segoe UI Variable Text\", \"Segoe UI\", Roboto, \"Noto Sans\", system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Inter, \"Segoe UI Variable Text\", \"Segoe UI\", Roboto, \"Noto Sans\", system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.55
  label:
    fontFamily: "Inter, \"Segoe UI Variable Text\", \"Segoe UI\", Roboto, \"Noto Sans\", system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 500
    letterSpacing: "0.01em"
  mono:
    fontFamily: "ui-monospace, \"Cascadia Mono\", Consolas, monospace"
    fontSize: "0.82rem"
    lineHeight: 1.3
rounded:
  clue: "3px"
  tail: "4px"
  control: "10px"
  card: "12px"
  bubble: "16px"
  panel: "16px"
  phone: "20px"
  pill: "999px"
spacing:
  gutter: "1rem"
  stack: "0.6rem"
  row: "0.9rem 1rem"
  panel: "1.25rem"
  measure: "44rem"
components:
  button-primary:
    backgroundColor: "{colors.volt}"
    textColor: "{colors.volt-ink}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.15rem"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.volt-hover}"
  button-secondary:
    backgroundColor: "{colors.graphite-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.15rem"
    height: "46px"
  button-choice:
    backgroundColor: "{colors.graphite-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.55rem 0.9rem"
    height: "44px"
  chip-category:
    backgroundColor: "{colors.volt-dim}"
    textColor: "{colors.volt}"
    rounded: "{rounded.pill}"
    padding: "0.12rem 0.5rem"
  filter-active:
    backgroundColor: "{colors.volt}"
    textColor: "{colors.volt-ink}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.85rem"
    height: "38px"
  input-search:
    backgroundColor: "{colors.graphite-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "0.6rem 1rem 0.6rem 2.6rem"
    height: "48px"
  card:
    backgroundColor: "{colors.graphite-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.row}"
  bubble-them:
    backgroundColor: "{colors.graphite-raised}"
    textColor: "{colors.ink}"
    padding: "0.55rem 0.85rem"
  bubble-mine:
    backgroundColor: "{colors.own-bubble}"
    textColor: "{colors.ink}"
    padding: "0.55rem 0.85rem"
  clue-mark:
    backgroundColor: "{colors.bait}"
    textColor: "{colors.bait-ink}"
    rounded: "{rounded.clue}"
---

# Design System: Arbalma

## Overview

**Creative North Star: "The Pocket Training Console"**

Arbalma is a training console a student carries in a pocket. The ground is near-black graphite, the surfaces are graphite cards separated by thin neutral hairlines, and a single volt lime carries everything the student can act on or earn: buttons, progress, XP, the active tab. Every scheme is played inside a believable messenger, so the most distinctive object in the system is the phone: a darker inset screen with chat bubbles, a typing indicator, notifications, link previews and a reply timer that drains and turns red under pressure.

Colour is semantic before it is decorative. Lime means act or progress, signal amber means "look closer, this is the bait", alarm coral means consequence, teal means safe. Because losing is a lesson and never a shame screen, coral appears as tinted grounds and hairlines with calm ink text, never as a full-bleed alarm. The system is dense but quiet: rem-based spacing, a single 44rem column, tabular numerals wherever a number changes.

Headings speak in a heavy, wide display voice: Unbounded ExtraBold in Russian, Onest ExtraBold in Kazakh (Unbounded has no ә ғ қ ң ө ұ ү һ). Inter Medium carries every word that is read or operated, in both languages. All three faces are self-hosted.

**Key Characteristics:**
- Dark-only world (`color-scheme: dark`), graphite ground with a faint lime radial glow at the top of the page.
- One action colour (lime); amber, coral and teal are reserved for meaning, never for decoration.
- 1px hairlines and tonal card steps carry structure; shadows are rare.
- Glass blur only on surfaces that float over scrolling content.
- Authored stroke SVG icons on a 24px grid; no raster assets.
- Tabular numerals for XP, balance, timers, counts and scores.

## Colors

A near-black graphite ground with one lime accent and three reserved signal colours.

### Primary
- **Volt Lime** (volt): the only action and progress colour. Primary buttons, the XP bar fill, the timer drain at rest, the active tab, the logo mark, category chips, active filters, combo-up, earned badges, focus rings, caret, checkbox accent, plan step numbers and text selection. Hover lightens to Pale Lime (volt-hover). Text on lime is Lime Ink (volt-ink), the ground colour itself.
- **Lime Wash** (volt-dim): the translucent lime behind category chips and the in-chat hint bubble.

### Secondary
- **Signal Amber** (bait): the "look closer" colour. Highlighted scam clues (`mark`, inked in Bait Ink), the bell on push notifications, and the medium-risk verdict on the help checklist (on Amber Ground with an amber hairline). Nothing else. Its warm orange cast keeps the bait distinct from the lime accent.

### Tertiary
- **Alarm Coral** (stop): consequences and danger. Failed results, the hot timer, the virtual loss sum, red-flag list markers, the "scam" answer, the help shortcut icon. Always paired with Ember Ground (stop-ground) or a translucent coral hairline, never as a filled surface.
- **Safe Teal** (ok): safe and saved outcomes, defence-rule ticks, the incoming-call icon, the "fine" answer, the low-risk verdict. Paired with Lagoon Ground (ok-ground).

### Neutral
- **Graphite Ground** (graphite-ground): page background and the theme colour.
- **Phone Glass** (phone-ground): the darker inset screen of the messenger.
- **Graphite Card** (graphite-card): cards, rows, inputs, panels, the chat header and the composer. The feature block runs a 160deg gradient from Graphite Card to #26262f.
- **Raised Graphite** (graphite-raised): buttons, incoming bubbles, blitz cards, mission icon tiles, items inside cards and the active desktop tab; one step lighter than a card.
- **Hairline / Strong Hairline**: 1px neutral borders at 9% and 17% of Frost Ink; strong for controls, open details and dominant panels.
- **Frost Ink** (ink): body text and headings.
- **Pewter** (ink-soft): secondary text, labels, metadata, placeholders and inactive tabs. Approved as the lightened small-text grey; it clears about 6:1 on the ground.
- **Smoke** (caption): the palette's caption grey, kept for disabled states and borders only. It measures under 4.5:1 for small text, so it never sets readable copy.
- **Olive Bubble / Olive Bubble Edge**: the student's own messages, in the simulator and the practice chat.
- **Paper / Paper Ink / Paper Line**: the light "outside world" surfaces inside the dark one: a phishing web page opened in the chat and the legal-notice consequence. They read as foreign documents on purpose.

### Named Rules
**The One Action Colour Rule.** Anything the student can press or earn is lime; nothing else is. A second accent for actions breaks the reading of the console.

**The Bait Rule.** Signal amber marks the thing to be suspicious of: a clue, an incoming notification, a medium-risk verdict. It never decorates, never fills a button, never marks success.

**The Calm Consequence Rule.** Coral arrives as a tinted ground plus a coral hairline with ink text. Debriefs stay readable and unshaming; no full-red screens.

**The Readable Grey Rule.** Small secondary text is Pewter, never Smoke. Smoke is for borders and disabled controls.

## Typography

**Display Font:** Unbounded ExtraBold (variable 200–900, `fonts/Unbounded.ttf`) for Russian; Onest ExtraBold (variable 100–900, `fonts/Onest.ttf`) for Kazakh via `html:lang(kk)`; fallback "Segoe UI Variable Display", "Segoe UI", system-ui
**Body Font:** Inter Medium (variable 100–900, `fonts/Inter.ttf`); fallback "Segoe UI Variable Text", "Segoe UI", Roboto, "Noto Sans", system-ui
**Label/Mono Font:** ui-monospace, "Cascadia Mono", Consolas, for URLs and domains only

All three faces are self-hosted under SIL OFL 1.1 (`fonts/OFL-Unbounded.txt`, `fonts/OFL-Onest.txt`, `fonts/OFL-Inter.txt`), loaded with `font-display: swap` through CSP `font-src 'self'`; Inter and Unbounded are preloaded.

**Character:** Unbounded is wide and loud, so it is set a step smaller and nearly untracked; Onest, narrower, runs larger and tighter in Kazakh. Inter Medium keeps reading and interface text even and sturdy on the dark ground. The display face is used on h1 (including the mission h1), the featured mission title, outcome headings, the blitz final score and the logo wordmark, nowhere else.

### Hierarchy
- **Display** (Unbounded 800, clamp(1.7rem, 6.6vw, 2.75rem), 1.08, -0.01em): the home hero, max 17ch, balanced wrap. In Kazakh it is **display-kk** (Onest 800, clamp(2rem, 8vw, 3.1rem), 1.04, -0.03em, max 15ch). Other screens use h1 at 1.85rem, 1.12, -0.01em (Kazakh -0.03em, 1.06).
- **Headline** (Unbounded 800, 1.3rem, 1.2, -0.01em): the featured next-mission title and the mission h1; Kazakh steps up to 1.5rem at -0.02em. Outcome headings sit at 1.15rem (Kazakh 1.35rem).
- **Title** (Inter 700, 1.15rem, 1.25): section h2, often with a trailing count or chip. h3 is 1rem, 600, Pewter.
- **Body** (Inter 500, 1rem, 1.55): all reading text; lead paragraphs 1.15rem in Pewter at 36ch; hints and metadata 0.85 to 0.95rem. Buttons and labels on controls are 600.
- **Label** (Inter 500, 0.78rem, +0.01em, sentence case): stat names in the status bar, sender names in bubbles (600), chip and tag text (600). Never uppercase.
- **Mono** (0.82rem, 1.3): URL lines in link previews and opened pages; 1.05rem/1.5 for blitz link cards.

### Named Rules
**The Tabular Numbers Rule.** Every number that changes (XP, balance, security index, timers, scores, counts) is set with `font-variant-numeric: tabular-nums`.

**The Mono Means Address Rule.** Monospace appears only on URLs and domains, so a link reads as a thing to inspect.

**The Two Voices Rule.** The display voice (Unbounded, or Onest in Kazakh) for headings; Inter for everything read or operated. Any display face must cover the Cyrillic of the language it serves, or that language falls back through `html:lang()` to one that does. Every face is self-hosted; no font hosts (the CSP allows only `font-src 'self'`).

## Layout

A single centred column (max 44rem, 1rem side gutter) under a sticky status bar. Mobile-first: under 760px the tabs are a fixed four-column bottom bar (min 52px targets, safe-area padding) and the body reserves 5.5rem below; during a mission on a phone the tab bar is hidden so the chat owns the screen. At 760px and up the tabs become an inline row of links under the header. Under 480px the status bar labels and numbers shrink one step and mission rows drop their right column beneath the title.

Spacing is rem-based without a formal scale. Recurring steps: 0.25 to 0.6rem gaps inside groups, 0.6rem between stacked cards, 0.9rem by 1rem row padding, 1.25rem panel padding, 2.25rem above section titles. Lists of missions are hairline-ruled rows, not cards; secondary destinations are cards. The phone is `min(40rem, 100svh - 10rem)` tall with a 22rem floor, and scroll targets carry a 9rem margin so the sticky header never covers them.

## Elevation & Depth

Depth is tonal first: ground, card, raised graphite, each separated by a 1px hairline. Shadows are reserved for the few objects that sit above the page: the featured mission, the phone and the toast, plus a small lift under earned badge medallions. Glass (backdrop blur) is used only where content scrolls underneath.

### Shadow Vocabulary
- **Feature lift** (`box-shadow: 0 12px 32px -12px rgba(0, 0, 0, .7)`): the next-mission block, the one dominant panel on home.
- **Device** (`box-shadow: 0 18px 44px -18px rgba(0, 0, 0, .85)`): the messenger phone.
- **Float** (`box-shadow: 0 12px 30px -10px rgba(0, 0, 0, .8)`): the achievement toast.
- **Medallion** (`box-shadow: 0 3px 8px -2px rgba(0, 0, 0, .6)`): earned badge icons only.

### Named Rules
**The Glass Floats Rule.** Backdrop blur appears only on surfaces that float over scrolling content: the sticky status bar (14px blur, 140% saturate, ground at 74%), the phone-width tab bar (14px, ground at 84%) and the toast (10px). Static cards are never glass.

**The Tonal First Rule.** A new surface gets a tonal step and a hairline before it gets a shadow. Shadows are soft, dark and negative-spread; never hard offsets.

## Shapes

Gently curved, graduated by size: 10px on in-context controls and small tiles (chat choices, help choices, the language toggle, mission icons, consequence artefacts), 12px on cards, inputs and help panels, 16px on dominant panels (feature, outcome, blitz panels and cards), 20px on the phone. Pills (999px) are for every call-to-action button (any `.btn` and any button in an action row, including the blitz start and the scam/fine answer pair), chips, tags, filters, the combo counter, the simulation tag and centred system notes. Chat bubbles keep one 4px "tail" corner on the speaker's side (top-left for them, top-right for mine) with 16px elsewhere; full-width messages (push, call, hint) are 14px with no tail. Clue highlights use a 3px radius and clone across line breaks. Borders are always 1px; dashed borders mean "an action you took" in the chat and "nothing here" in empty states.

## Components

### Buttons
- **Shape:** call-to-action buttons are pills (999px); in-context choice buttons keep a gentle curve (10px). 46px minimum height, 600 weight, icon gap 0.5rem.
- **Primary:** Volt Lime fill and border, Lime Ink text; hover to Pale Lime.
- **Secondary:** Raised Graphite with a strong hairline, ink text, pill; hover brightens the border to Pewter.
- **Choice:** Raised Graphite, 10px, left-aligned, 44px, 500 weight; hover turns the border lime.
- **Press:** every button scales to 0.98 on `:active` (0.15s, expo ease-out). Disabled drops to 50% opacity with Smoke text.
- **Variants:** small (36px), big (54px, 1.1rem, blitz start), plain (no fill), answer (58px pill, coral or teal text and hairline for scam/fine).

### Chips (category, tag, filter)
- **Category chip:** Lime Wash ground, lime 0.78rem 600 text, pill.
- **Result tag:** transparent pill with a strong hairline and Pewter text; safe/saved tint teal, fail tints coral, with a heavier-stroke check or cross icon.
- **Filter:** plain pill, 38px; pressed state fills lime with Lime Ink text (`aria-pressed`).

### Cards / Containers
- **Corner Style:** 12px for cards and rows of destinations, 16px for dominant panels.
- **Background:** Graphite Card; items inside a card (incoming bubbles, mission icons, the opening-message peek) step up to Raised Graphite.
- **Shadow Strategy:** none, except the feature lift (see Elevation).
- **Border:** hairline at rest, strong hairline on hover or when open.
- **Internal Padding:** 0.9rem by 1rem for cards, 1.25rem for panels.

### Inputs / Fields
- **Search:** 48px, Graphite Card, strong hairline, 12px radius, leading search icon at 0.85rem, Pewter placeholder, lime caret.
- **Focus:** border turns lime with a 2px lime outline at 1px offset. Elsewhere focus is a 2px lime outline at 3px offset.
- **Checkbox rows:** 50px hairline-ruled rows with 22px lime-accented boxes.

### Navigation
- **Status bar:** sticky glass header: shield logo (lime icon, display face 800), language toggle (44px, pressed state on Raised Graphite), then a three-column stat grid: rank with a 5px lime XP bar, balance in ₸ (turns coral when down), security index.
- **Tabs:** phone: fixed glass bottom bar, icon over 0.75rem label, active in lime. Desktop: inline links, active on Raised Graphite with a hairline.

### Messenger Phone (signature)
An inset device on Phone Glass with a 20px radius and the device shadow. Header on Graphite Card: back arrow, gradient avatar, name with a status line that turns lime while typing, and a "simulation" pill. The log stacks message kinds: **them** (Raised Graphite, lime sender label), **mine** (Olive Bubble with its edge), **act** (dashed, right-aligned, Pewter, prefixed with an arrow: an action the student took), **push** (full-width notification on Graphite Card with an amber bell), **link** (preview card with a mono URL line), **page** (a light Paper document with form-field stubs), **call** (teal phone icon, number in tabular figures), **sys** (Lime Wash hint) and centred pill notes. Three blinking dots show typing.

### Timer Composer
The reply area under the log, on Graphite Card: choice buttons stacked left-aligned (hover border lime) above a clock line with a 3px lime drain bar. When time runs low the clock goes **hot**: coral text, the count grows to 1.5rem, the drain turns coral and the whole composer takes Ember Ground with a coral top hairline.

### Outcome and Consequences
The result panel (16px): safe/saved on Lagoon Ground with a teal shield; fail on Ember Ground. A failure shows consequence artefacts as 10px tiles: **freeze** (Raised Graphite, coral lock, loss sum), **legal** (a light Paper notice) and **loss** (darkened tile, coral arrow turned up-right (money leaving), coral sum). A calm line always follows: you can still back out. Then an XP line in lime and the debrief: red flags with coral markers, defence rules with teal ticks.

### Blitz
Idle and result panels at 16px on Graphite Card; a HUD row with timer and drain, score and a combo pill that fills lime on a streak; the card (Raised Graphite, 16px, min 11rem) arrives with the entrance motion and borders teal or coral after an answer, with the clue highlighted in amber. The final score is 3.2rem, display face 800, lime.

### Toast
Bottom-centred, max 22rem, glass over Graphite Card at 94%, 14px radius, lime hairline, float shadow, lime badge icon. Arrives with the entrance motion and leaves by fading and dropping 0.5rem.

### Motion
One entrance, **arrive** (from 0 opacity, 0.5rem lower and 3px blur, on cubic-bezier(.16, 1, .3, 1)), used by messages (0.45s), blitz cards (0.35s) and toasts (0.5s). Plus the typing dots (1s blink), the XP bar width (0.8s), the timer drain (0.2s linear) and the hot composer ground (0.4s). Under `prefers-reduced-motion` every animation and transition is off, and scrolling becomes instant.

## Do's and Don'ts

### Do:
- **Do** keep lime (volt) as the single action and progress colour, with Lime Ink text on any lime fill.
- **Do** reserve Signal Amber (bait) for clues, the push-notification bell and the medium-risk verdict.
- **Do** show consequences as Ember Ground plus a coral hairline, followed by a calm "you can still back out" line.
- **Do** set small secondary text in Pewter (ink-soft); keep Smoke (caption) for borders and disabled states.
- **Do** set every changing number in tabular numerals.
- **Do** set headings in Unbounded 800 and switch them to Onest 800 under `html:lang(kk)`; set everything else in Inter 500 (600 on buttons and labels).
- **Do** make call-to-action buttons pills and keep in-context choices at 10px.
- **Do** use the stroke icon set from `src/ui.js` (24px grid, 1.8 stroke, round caps and joins, `currentColor`); add new icons to that set as single paths.
- **Do** give every new surface a tonal step and a 1px hairline before considering a shadow.
- **Do** keep tap targets at 44px or more (46px buttons, 52px phone tabs).
- **Do** keep every animation behind `prefers-reduced-motion` and use the one arrive entrance for anything that appears.

### Don't:
- **Don't** put backdrop blur on anything that does not float over scrolling content.
- **Don't** use amber for highlights, success or decoration.
- **Don't** fill a screen or button with alarm coral; never shame a student who failed.
- **Don't** set readable text in Smoke (caption); it fails 4.5:1.
- **Don't** use monospace outside URLs and domains.
- **Don't** add raster images or icon fonts; icons are inline SVG paths.
- **Don't** add a light theme variant; the paper surfaces exist only as foreign documents inside the dark world.
- **Don't** set Kazakh headings in Unbounded, set body text, buttons or labels in a display face, or load any font from another host.
