// The two screens a visitor sees after the splash: real figures, then a full-screen chat with a "recruiter".
// Answers live only in memory; nothing about the test is saved.
import { WELCOME as W, FACTS, TEST, LAST_REPLY, VERDICTS, verdictFor } from '../data/welcome.js?v=20';
import { h, t, icon, onLeave, calm, riseLetters } from '../ui.js?v=20';

const fmt = (n) => new Intl.NumberFormat('ru').format(n);

export function welcomeStats() {
  const nums = [];
  const facts = FACTS.map((f) => {
    const num = h('strong', { className: 'fact-num num' }, f.value ? fmt(calm() ? f.value : 0) + (f.suffix ?? '') : t(f.big));
    if (f.value) nums.push([num, f]);
    return h('li', { className: 'fact' }, num, h('span', {}, t(f.text)));
  });

  if (!calm()) {
    let raf = 0;
    const start = performance.now() + 250;
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - start) / 1300));
      const e = 1 - Math.pow(1 - p, 3);
      for (const [el, f] of nums) el.textContent = fmt(Math.round(f.value * e)) + (f.suffix ?? '');
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    onLeave(() => cancelAnimationFrame(raf));
  }

  return [
    h('h1', { tabIndex: -1, className: 'hero welcome-h' }, t(W.title)),
    h('p', { className: 'lead' }, t(W.lead)),
    h('ul', { className: 'facts' }, facts),
    h('p', { className: 'hint sources' }, t(W.sourcesLabel) + ': ', W.sources.flatMap((s, i) =>
      [i ? '; ' : '', h('a', { href: s.href, target: '_blank', rel: 'noopener noreferrer' }, t(s.name))])),
    h('div', { className: 'welcome-go' },
      h('a', { href: '#/test', className: 'btn primary big' }, t(W.start), icon('arrow')),
      h('p', { className: 'hint' }, t(W.startHint)),
      h('a', { href: '#/', className: 'skip-link' }, t(W.skip))),
  ];
}

export function welcomeTest() {
  const timers = new Set();
  const later = (fn, ms) => { const x = setTimeout(() => { timers.delete(x); fn(); }, calm() ? Math.min(ms, 120) : ms); timers.add(x); };
  onLeave(() => { for (const x of timers) clearTimeout(x); timers.clear(); });

  const scores = [];
  const status = h('span', { className: 'cstatus' }, t(W.online));
  const log = h('div', { className: 'log', role: 'log', 'aria-live': 'polite', 'aria-label': t(W.contact) });
  const choices = h('div', { className: 'choices' });
  const screen = h('section', { className: 'phone full' },
    h('header', { className: 'chead' },
      h('a', { href: '#/start', className: 'cback', 'aria-label': t(W.close) }, icon('arrow')),
      h('span', { className: 'avatar', 'aria-hidden': 'true' }, 'А'),
      h('span', { className: 'cwho' }, h('strong', {}, t(W.contact)), status),
      h('span', { className: 'simtag' }, t(W.sim))),
    log,
    h('div', { className: 'composer' }, choices));

  const add = (el) => { log.append(el); log.scrollTop = log.scrollHeight; return el; };

  // Scammer types each line in turn, then `done` runs.
  function speak(lines, done) {
    if (!lines.length) return done();
    const [line, ...rest] = lines;
    status.textContent = t(W.typing);
    status.classList.add('typing');
    const dots = add(h('div', { className: 'msg them dots', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')));
    later(() => {
      dots.remove();
      status.textContent = t(W.online);
      status.classList.remove('typing');
      add(h('div', { className: 'msg them' }, h('p', {}, t(line))));
      later(() => speak(rest, done), 450);
    }, Math.min(2000, 650 + t(line).length * 11));
  }

  function step(i) {
    const s = TEST[i];
    const lines = i && s.reply ? [s.reply[scores[i - 1]], ...s.say] : s.say;
    speak(lines, () => {
      choices.replaceChildren(...s.me.map((c) => h('button', {
        type: 'button',
        className: 'pick',
        onclick: () => {
          choices.replaceChildren();
          scores.push(c.score);
          add(h('div', { className: 'msg mine' }, h('p', {}, t(c.say))));
          later(() => (i + 1 < TEST.length ? step(i + 1) : end()), 500);
        },
      }, t(c.say))));
      log.scrollTop = log.scrollHeight;
      choices.querySelector('button')?.focus({ preventScroll: true });
    });
  }

  function end() {
    const last = scores[scores.length - 1];
    const show = () => later(() => result(), 1100);
    if (last === 2) { add(h('p', { className: 'note' }, t(W.blocked))); show(); }
    else speak([LAST_REPLY[last]], show);
  }

  function result() {
    const kind = verdictFor(scores);
    const v = VERDICTS[kind];
    const mark = (s) => (s === 2 ? 'ok' : s === 1 ? 'mid' : 'bad');
    const out = h('section', { className: 'verdict-screen v-' + kind },
      h('span', { className: 'v-icon', 'aria-hidden': 'true' }, icon(kind === 'bad' ? 'info' : 'shield')),
      h('h1', { tabIndex: -1 }, t(v.title)),
      h('p', { className: 'lead' }, t(v.text)),
      h('h2', {}, t(W.yourAnswers)),
      h('ol', { className: 'v-answers' }, TEST.map((s, i) =>
        h('li', { className: 'a-' + mark(scores[i]) },
          icon(scores[i] === 2 ? 'check' : scores[i] === 1 ? 'info' : 'x'),
          h('span', {}, h('strong', {}, t(s.me.find((c) => c.score === scores[i]).say)), h('span', {}, t(s.why)))))),
      h('div', { className: 'actions' },
        h('a', { href: '#/', className: 'btn primary big' }, t(v.cta), icon('arrow')),
        h('button', { type: 'button', className: 'btn', onclick: () => dispatchEvent(new HashChangeEvent('hashchange')) }, t(W.again))));
    screen.replaceWith(out);
    for (const el of out.querySelectorAll('h1, h2')) riseLetters(el);
    scrollTo(0, 0);
    out.querySelector('h1').focus({ preventScroll: true });
  }

  later(() => step(0), 500);
  return [screen];
}
