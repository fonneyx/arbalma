// The two screens a visitor sees after the splash: real figures, then a full-screen chat with a "recruiter".
// Answers live only in memory; nothing about the test is saved.
import { WELCOME as W, FACTS, TEST, LAST_REPLY, VERDICTS, verdictFor } from '../data/welcome.js?v=29';
import { h, t, icon, onLeave, calm, riseLetters } from '../ui.js?v=29';

const fmt = (n) => new Intl.NumberFormat('ru').format(n);

// Counter (after Animata's text/counter): the number is pulled from 0 to its target by a spring
// (stiffness 80, damping 60, mass 1, as in motion's useSpring). It starts once the figure is on screen
// and the splash has closed, after `delay` ms. Returns a stop function.
function countUp(el, target, format, delay) {
  let raf = 0;
  let timer = 0;
  let io = null;
  let mo = null;
  const k = 80;
  const c = 60;
  const run = () => {
    let x = 0;
    let v = 0;
    let last = performance.now();
    const frame = (now) => {
      // Small fixed steps keep this heavily damped spring stable at any frame rate.
      for (let left = Math.min(64, now - last) / 1000; left > 0; left -= 0.002) {
        const dt = Math.min(0.002, left);
        v += (-k * (x - target) - c * v) * dt;
        x += v * dt;
      }
      last = now;
      if (Math.abs(target - x) < 0.5 && Math.abs(v) < 0.5) { el.textContent = format(target); return; }
      el.textContent = format(Math.round(x));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  };
  const ready = () => {
    io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      timer = setTimeout(run, delay);
    });
    io.observe(el);
  };
  // While the splash is up the figures are hidden under it, so wait for it to close.
  const root = document.documentElement;
  if (root.classList.contains('intro-on')) {
    mo = new MutationObserver(() => { if (!root.classList.contains('intro-on')) { mo.disconnect(); ready(); } });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
  } else ready();
  return () => { cancelAnimationFrame(raf); clearTimeout(timer); io?.disconnect(); mo?.disconnect(); };
}

export function welcomeStats() {
  const nums = [];
  const facts = FACTS.map((f) => {
    const num = h('strong', { className: 'fact-num num' }, f.value ? fmt(calm() ? f.value : 0) + (f.suffix ?? '') : t(f.big));
    if (f.value) nums.push([num, f]);
    return h('li', { className: 'fact' }, num, h('span', {}, t(f.text)));
  });

  if (!calm()) {
    const stops = nums.map(([el, f], i) => countUp(el, f.value, (x) => fmt(x) + (f.suffix ?? ''), 150 + i * 150));
    onLeave(() => stops.forEach((stop) => stop()));
  }

  return [
    h('h1', { tabIndex: -1, className: 'hero welcome-h' }, t(W.title)),
    h('p', { className: 'lead' }, t(W.lead)),
    h('ul', { className: 'facts' }, facts),
    h('p', { className: 'hint sources' }, t(W.sourcesLabel) + ': ', W.sources.flatMap((s, i) =>
      [i ? '; ' : '', h('a', { href: s.href, target: '_blank', rel: 'noopener noreferrer' }, t(s.name))])),
    h('div', { className: 'welcome-go' },
      h('a', { href: '#/test', className: 'btn primary big' }, t(W.start), icon('arrow'))),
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
        h('a', { href: '#/', className: 'btn primary big' }, t(v.cta), icon('arrow'))));
    screen.replaceWith(out);
    for (const el of out.querySelectorAll('h1, h2')) riseLetters(el);
    scrollTo(0, 0);
    out.querySelector('h1').focus({ preventScroll: true });
  }

  later(() => step(0), 500);
  return [screen];
}
