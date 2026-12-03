---
name: Arbalma
description: A pocket training console where students play fraud schemes inside a believable messenger and leave with the debrief.
colors:
  graphite-ground: "#0d1014"
  phone-ground: "#0a0d11"
  graphite-panel: "#151a21"
  graphite-raised: "#1b222b"
  hairline: "rgba(170, 195, 225, .13)"
  hairline-strong: "rgba(170, 195, 225, .24)"
  ink: "#e9eef5"
  ink-soft: "#a0acbb"
  volt: "#3be3ff"
  volt-hover: "#7aeeff"
  volt-ink: "#031519"
  volt-dim: "rgba(59, 227, 255, .14)"
  bait: "#ffe14d"
  bait-ink: "#1a1600"
  stop: "#ff6b7d"
  stop-ground: "#2a1218"
  ok: "#46e0a0"
  ok-ground: "#0f2620"
  own-bubble: "#1c4a5a"
  own-bubble-edge: "#23596b"
  paper: "#eef1f5"
  paper-ink: "#14181e"
  paper-line: "#d4dae2"
typography:
  display:
    fontFamily: "Onest, \"Segoe UI Variable Display\", \"Segoe UI\", system-ui, sans-serif"
    fontSize: "clamp(2rem, 8vw, 3.1rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Onest, \"Segoe UI Variable Display\", \"Segoe UI\", system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "\"Segoe UI Variable Text\", \"Segoe UI\", Roboto, \"Noto Sans\", system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "\"Segoe UI Variable Text\", \"Segoe UI\", Roboto, \"Noto Sans\", system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "\"Segoe UI Variable Text\", \"Segoe UI\", Roboto, \"Noto Sans\", system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 400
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
    rounded: "{rounded.control}"
    padding: "0.6rem 1.15rem"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.volt-hover}"
  button-secondary:
    backgroundColor: "{colors.graphite-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.6rem 1.15rem"
    height: "46px"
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
    backgroundColor: "{colors.graphite-panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "0.6rem 1rem 0.6rem 2.6rem"
    height: "48px"
  card:
    backgroundColor: "{colors.graphite-panel}"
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

Arbalma is a training console a student carries in a pocket. The ground is deep graphite, the surfaces are graphite panels separated by thin cool hairlines, and a single electric cyan carries everything the student can act on or earn: buttons, progress, XP, the active tab. Every scheme is played inside a believable messenger, so the most distinctive object in the system is the phone: a darker inset screen with chat bubbles, a typing indicator, notifications, link previews and a reply timer that drains and turns red under pressure.

Colour is semantic before it is decorative. Cyan means act or progress, signal yellow means "look closer, this is the bait", alarm red means consequence, mint means safe. Because losing is a lesson and never a shame screen, red appears as tinted grounds and hairlines with calm ink text, never as a full-bleed alarm. The system is dense but quiet: rem-based spacing, a single 44rem column, tabular numerals wherever a number changes.

Headings speak in Onest, a self-hosted geometric grotesque with full Kazakh Cyrillic (ә ғ қ ң ө ұ ү һ і), set heavy and tight. Body and UI text stay on the platform sans so reading text never waits for a download.

**Key Characteristics:**
- Dark-only world (`color-scheme: dark`), graphite ground with a faint cyan radial glow at the top of the page.
- One action colour (cyan); yellow, red and mint are reserved for meaning, never for decoration.
- 1px hairlines and tonal panel steps carry structure; shadows are rare.
- Glass blur only on surfaces that float over scrolling content.
- Authored stroke SVG icons on a 24px grid; no raster assets.
- Tabular numerals for XP, balance, timers, counts and scores.

## Colors

A graphite ground with one electric accent and three reserved signal colours.

### Primary
- **Electric Cyan** (volt): the only action and progress colour. Primary buttons, the XP bar fill, the timer drain at rest, the active tab, the logo mark, category chips, active filters, combo-up, earned badges, focus rings, caret and text selection. Hover lightens to Pale Cyan (volt-hover). Text on cyan is Cyan Ink (volt-ink), near-black with a cyan cast.
- **Cyan Wash** (volt-dim): the translucent cyan behind category chips and the in-chat hint bubble.

### Secondary
- **Signal Yellow** (bait): the "look closer" colour. Highlighted scam clues (`mark`, inked in bait-ink), the bell on push notifications, and the medium-risk verdict on the help checklist. Nothing else.

### Tertiary
- **Alarm Coral** (stop): consequences and danger. Failed results, the hot timer, the virtual loss sum, red-flag list markers, the "scam" answer, the help shortcut icon. Always paired with Ember Ground (stop-ground) or a translucent coral hairline, never as a filled surface.
- **Safe Mint** (ok): safe and saved outcomes, defence-rule ticks, the incoming-call icon, the "fine" answer. Paired with Moss Ground (ok-ground).

### Neutral
- **Graphite Ground** (graphite-ground): page background and the theme colour.
- **Phone Glass** (phone-ground): the darker inset screen of the messenger.
- **Graphite Panel** (graphite-panel): cards, rows, inputs, composer and chat header.
- **Raised Graphite** (graphite-raised): buttons, incoming bubbles, blitz cards, active desktop tab; one step lighter than a panel.
- **Hairline / Strong Hairline**: 1px cool borders at 13% and 24%; strong for controls, open details and dominant panels.
- **Frost Ink** (ink) and **Slate** (ink-soft): body text and secondary text, labels, metadata.
- **Own Bubble / Own Bubble Edge**: the student's own messages, in the simulator and the practice chat.
- **Paper / Paper Ink / Paper Line**: the light "outside world" surfaces inside the dark one: a phishing web page opened in the chat and the legal-notice consequence. They read as foreign documents on purpose.

### Named Rules
**The One Action Colour Rule.** Anything the student can press or earn is cyan; nothing else is. A second accent for actions breaks the reading of the console.

**The Bait Rule.** Signal yellow marks the thing to be suspicious of: a clue, an incoming notification, a medium-risk verdict. It never decorates, never fills a button, never marks success.

**The Calm Consequence Rule.** Red arrives as a tinted ground plus a coral hairline with ink text. Debriefs stay readable and unshaming; no full-red screens.

## Typography

**Display Font:** Onest (variable, 100–900), self-hosted from `fonts/Onest.ttf` under SIL OFL 1.1 (`fonts/OFL.txt`), loaded through CSP `font-src 'self'`; fallback "Segoe UI Variable Display", "Segoe UI", system-ui
**Body Font:** system sans ("Segoe UI Variable Text", "Segoe UI", Roboto, "Noto Sans", system-ui)
**Label/Mono Font:** ui-monospace, "Cascadia Mono", Consolas, for URLs and domains only

**Character:** Onest gives headings a compact, confident fintech voice in both Russian and Kazakh; the system sans keeps body text native and instant. The display face is used on h1, the featured mission title, outcome headings, the blitz final score and the logo wordmark, nowhere else.

### Hierarchy
- **Display** (Onest 800, clamp(2rem, 8vw, 3.1rem), 1.04, -0.03em): the home hero, max 15ch, balanced wrap. Other screens use h1 in Onest 800 at 1.85rem, -0.03em.
- **Headline** (Onest 700, 1.5rem, 1.2, -0.02em): the featured next-mission title and the mission h1; outcome headings at 1.35rem sit at this level.
- **Title** (700, 1.15rem, 1.25): section h2, often with a trailing count or chip. h3 is 1rem, 600, Slate.
- **Body** (400, 1.0625rem, 1.5): all reading text; lead paragraphs 1.15rem in Slate at 36ch; hints and metadata 0.85 to 0.95rem.
- **Label** (400, 0.78rem, +0.01em, sentence case): stat names in the status bar, sender names in bubbles, chip and tag text (600). Never uppercase.
- **Mono** (0.82rem, 1.3): URL lines in link previews and opened pages; 1.05rem/1.5 for blitz link cards.

### Named Rules
**The Tabular Numbers Rule.** Every number that changes (XP, balance, security index, timers, scores, counts) is set with `font-variant-numeric: tabular-nums`.

**The Mono Means Address Rule.** Monospace appears only on URLs and domains, so a link reads as a thing to inspect.

**The Two Voices Rule.** Onest for headings, system sans for everything read or operated. Any replacement display face must cover Kazakh Cyrillic and be self-hosted; no font hosts (the CSP allows only `font-src 'self'`).

## Layout

A single centred column (max 44rem, 1rem side gutter) under a sticky status bar. Mobile-first: under 760px the tabs are a fixed four-column bottom bar (min 52px targets, safe-area padding) and the body reserves 5.5rem below; during a mission on a phone the tab bar is hidden so the chat owns the screen. At 760px and up the tabs become an inline row of pill-shaped links under the header. Under 480px the status bar labels and numbers shrink one step and mission rows drop their right column beneath the title.

Spacing is rem-based without a formal scale. Recurring steps: 0.25 to 0.6rem gaps inside groups, 0.6rem between stacked cards, 0.9rem by 1rem row padding, 1.25rem panel padding, 2.25rem above section titles. Lists of missions are hairline-ruled rows, not cards; secondary destinations are cards. The phone is `min(40rem, 100svh - 10rem)` tall with a 22rem floor, and scroll targets carry a 9rem margin so the sticky header never covers them.

## Elevation & Depth

Depth is tonal first: ground, panel, raised panel, each separated by a 1px hairline. Shadows are reserved for the few objects that sit above the page: the featured mission, the phone and the toast, plus a small lift under earned badge medallions. Glass (backdrop blur) is used only where content scrolls underneath.

### Shadow Vocabulary
- **Feature lift** (`box-shadow: 0 12px 32px -12px rgba(0, 0, 0, .7)`): the next-mission block, the one dominant panel on home.
- **Device** (`box-shadow: 0 18px 44px -18px rgba(0, 0, 0, .85)`): the messenger phone.
- **Float** (`box-shadow: 0 12px 30px -10px rgba(0, 0, 0, .8)`): the achievement toast.
- **Medallion** (`box-shadow: 0 3px 8px -2px rgba(0, 0, 0, .6)`): earned badge icons only.

### Named Rules
**The Glass Floats Rule.** Backdrop blur appears only on surfaces that float over scrolling content: the sticky status bar (14px blur, 140% saturate), the phone-width tab bar (14px) and the toast (10px). Static cards are never glass.

**The Tonal First Rule.** A new surface gets a panel step and a hairline before it gets a shadow. Shadows are soft, dark and negative-spread; never hard offsets.

## Shapes

Gently curved, graduated by size: 10px on controls and small tiles (buttons, mission icons, consequence artefacts), 12px on cards, inputs and help panels, 16px on dominant panels (feature, outcome, blitz panels and cards), 20px on the phone. Pills (999px) are for chips, tags, filters, the combo counter, the simulation tag and centred system notes. Chat bubbles keep one 4px "tail" corner on the speaker's side (top-left for them, top-right for mine) with 16px elsewhere; full-width messages (push, call, hint) are 14px with no tail. Clue highlights use a 3px radius and clone across line breaks. Borders are always 1px; dashed borders mean "an action you took" in the chat and "nothing here" in empty states.

## Components

### Buttons
- **Shape:** gently curved (10px), 46px minimum height, 600 weight, icon gap 0.5rem.
- **Primary:** Electric Cyan fill and border, Cyan Ink text; hover to Pale Cyan.
- **Secondary:** Raised Graphite with a strong hairline, ink text; hover brightens the border to Slate.
- **Press:** every button scales to 0.98 on `:active` (0.15s, expo ease-out). Disabled drops to 45% opacity.
- **Variants:** small (36px), big (54px, 1.1rem, blitz start), plain (no fill), answer (58px, coloured coral or mint text and hairline for scam/fine).

### Chips (category, tag, filter)
- **Category chip:** Cyan Wash ground, cyan 0.78rem 600 text, pill.
- **Result tag:** transparent pill with a strong hairline and Slate text; safe/saved tint mint, fail tints coral, with a heavier-stroke check or cross icon.
- **Filter:** plain pill, 38px; pressed state fills cyan with Cyan Ink text (`aria-pressed`).

### Cards / Containers
- **Corner Style:** 12px for cards and rows of destinations, 16px for dominant panels.
- **Background:** Graphite Panel; the feature block uses a 160deg graphite gradient (#18212b to #121820).
- **Shadow Strategy:** none, except the feature lift (see Elevation).
- **Border:** hairline at rest, strong hairline on hover or when open.
- **Internal Padding:** 0.9rem by 1rem for cards, 1.25rem for panels.

### Inputs / Fields
- **Search:** 48px, Graphite Panel, strong hairline, 12px radius, leading search icon at 0.85rem, cyan caret.
- **Focus:** border turns cyan with a 2px cyan outline at 1px offset. Elsewhere focus is a 2px cyan outline at 3px offset.
- **Checkbox rows:** 50px hairline-ruled rows with 22px cyan-accented boxes.

### Navigation
- **Status bar:** sticky glass header: shield logo (cyan icon, 800 weight), language toggle (44px pills, pressed state on Raised Graphite), then a three-column stat grid: rank with a 5px cyan XP bar, balance in ₸ (turns coral when down), security index.
- **Tabs:** phone: fixed glass bottom bar, icon over 0.75rem label, active in cyan. Desktop: inline links, active on Raised Graphite with a hairline.

### Messenger Phone (signature)
An inset device on Phone Glass with a 20px radius and the device shadow. Header: back arrow, gradient avatar, name with a status line that turns cyan while typing, and a "simulation" pill. The log stacks message kinds: **them** (Raised Graphite, cyan sender label), **mine** (Own Bubble), **act** (dashed, right-aligned, Slate, prefixed with an arrow: an action the student took), **push** (full-width notification with a yellow bell), **link** (preview card with a mono URL line), **page** (a light Paper document with form-field stubs), **call** (mint phone icon, number in tabular figures), **sys** (Cyan Wash hint) and centred pill notes. Three blinking dots show typing.

### Timer Composer
The reply area under the log: choice buttons stacked left-aligned (hover border cyan) above a clock line with a 3px drain bar. When time runs low the clock goes **hot**: coral text, the count grows to 1.5rem, the drain turns coral and the whole composer takes Ember Ground with a coral top hairline.

### Outcome and Consequences
The result panel (16px): safe/saved on Moss Ground with a mint shield; fail on Ember Ground. A failure shows consequence artefacts as 10px tiles: **freeze** (Raised Graphite, coral lock, loss sum), **legal** (a light Paper notice) and **loss** (darkened tile, coral arrow turned up-right (money leaving), coral sum). A calm line always follows: you can still back out. Then an XP line in cyan and the debrief: red flags with coral markers, defence rules with mint ticks.

### Blitz
Idle and result panels at 16px; a HUD row with timer and drain, score and a combo pill that fills cyan on a streak; the card (Raised Graphite, 16px, min 11rem) arrives with the entrance motion and borders mint or coral after an answer, with the clue highlighted in yellow. The final score is 3.2rem, 800, cyan.

### Toast
Bottom-centred, max 22rem, glass over Raised Graphite at 92%, 14px radius, cyan hairline, float shadow, cyan badge icon. Arrives with the entrance motion and leaves by fading and dropping 0.5rem.

### Motion
One entrance, **arrive** (from 0 opacity, 0.5rem lower and 3px blur, on cubic-bezier(.16, 1, .3, 1)), used by messages (0.45s), blitz cards (0.35s) and toasts (0.5s). Plus the typing dots (1s blink), the XP bar width (0.8s), the timer drain (0.2s linear) and the hot composer ground (0.4s). Under `prefers-reduced-motion` every animation and transition is off, and scrolling becomes instant.

## Do's and Don'ts

### Do:
- **Do** keep cyan (volt) as the single action and progress colour, with Cyan Ink text on any cyan fill.
- **Do** reserve Signal Yellow (bait) for clues, the push-notification bell and the medium-risk verdict.
- **Do** show consequences as Ember Ground plus a coral hairline, followed by a calm "you can still back out" line.
- **Do** set every changing number in tabular numerals.
- **Do** use the stroke icon set from `src/ui.js` (24px grid, 1.8 stroke, round caps and joins, `currentColor`); add new icons to that set as single paths.
- **Do** give every new surface a panel step and a 1px hairline before considering a shadow.
- **Do** keep tap targets at 44px or more (46px buttons, 52px phone tabs).
- **Do** keep every animation behind `prefers-reduced-motion` and use the one arrive entrance for anything that appears.

### Don't:
- **Don't** put backdrop blur on anything that does not float over scrolling content.
- **Don't** use yellow for highlights, success or decoration.
- **Don't** fill a screen or button with alarm red; never shame a student who failed.
- **Don't** use monospace outside URLs and domains.
- **Don't** add raster images or icon fonts; icons are inline SVG paths.
- **Don't** add a light theme variant; the paper surfaces exist only as foreign documents inside the dark world.
- **Don't** set body text, buttons or labels in Onest, or load any font from another host.
