import { SIGNS, rate } from './checker.js';
import { UI, REQUESTS, DONE, NOW, stepsFor, CHANGED_MIND, BANK_NOTE, LAW, LINKS, FRIEND, FRIEND_SAYS, TRICKS, CHAT } from './content.js';
import { G } from './data/game.js';
import { h, t, icon, getLang, setLang, leave } from './ui.js';
import { stats } from './state/progress.js';
import { store } from './state/store.js';
import { renderStatus, toast } from './modules/status.js';
import { dashboard } from './modules/dashboard.js';
import { simulator } from './modules/simulator.js';
import { base } from './modules/base.js';
import { blitz } from './modules/blitz.js';

const root = document.getElementById('app');

// Help screens (the original Arbalma flows) go back to the help hub.
const page = (title, ...kids) => [
  h('a', { href: '#/help', className: 'back' }, '← ' + t(UI.back)),
  h('h1', { tabIndex: -1 }, title),
  ...kids,
];
const error = (msg) => h('p', { className: 'error', role: 'alert' }, msg);
const row = (href, title, sub) => h('a', { href, className: 'row' }, h('strong', {}, title), h('span', {}, sub));
const alreadyLink = () => h('a', { href: '#/already', className: 'urgent' }, h('strong', {}, t(UI.already)), h('span', {}, t(UI.alreadySub)));

function copyBlock(text) {
  const btn = h('button', {
    className: 'small',
    type: 'button',
    onclick: async () => {
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = t(UI.copied);
      } catch {
        btn.textContent = t(UI.copyFail);
      }
      setTimeout(() => { btn.textContent = t(UI.copy); }, 2000);
    },
  }, t(UI.copy));
  return h('div', { className: 'reply' }, h('p', {}, text), btn);
}

const pages = {
  '': () => dashboard(),
  mission: (id) => simulator(id),
  base: (id) => base(id),
  blitz: () => blitz(),

  help: () => [
    h('h1', { tabIndex: -1, className: 'hero' }, t(UI.homeTitle)),
    h('p', { className: 'lead' }, t(UI.homeLead)),
    h('nav', { className: 'asks' }, REQUESTS.map((r) =>
      h('a', { href: '#/ask/' + r.id, className: 'ask' }, h('strong', {}, t(r.title)), h('mark', {}, t(r.quote))))),
    alreadyLink(),
    h('nav', { className: 'rows' },
      row('#/friend', t(UI.friend), t(UI.friendSub)),
      row('#/check', t(UI.signs), t(UI.signsSub)),
      row('#/practice', t(UI.practice), t(UI.practiceSub))),
  ],

  ask: (id) => {
    const r = REQUESTS.find((x) => x.id === id);
    if (!r) return pages['']();
    return page(t(r.title),
      h('p', {}, h('mark', {}, t(r.quote))),
      h('h2', {}, t(UI.what)), h('p', {}, t(r.what)),
      h('h2', {}, t(UI.risk)), h('p', {}, t(r.risk)), ...(r.law ? [h('p', { className: 'hint' }, t(r.law))] : []),
      h('h2', {}, t(UI.refuse)), ...r.replies.map((x) => copyBlock(t(x))),
      alreadyLink());
  },

  check: () => {
    const boxes = SIGNS.map((x) => ({ x, el: h('input', { type: 'checkbox' }) }));
    const out = h('section', { 'aria-live': 'polite' });
    const run = () => {
      const { level, picked } = rate(boxes.filter((b) => b.el.checked).map((b) => b.x.id));
      out.replaceChildren(
        h('div', { className: 'verdict ' + level }, h('h2', {}, t(UI[level])), h('p', {}, t(UI[level + 'Text']))),
        h('ul', { className: 'why' }, picked.map((x) => h('li', {}, t(x.why)))),
        ...(REQUESTS.filter((r) => picked.some((x) => x.id === r.id)).map((r) =>
          row('#/ask/' + r.id, t(UI.refuse), t(r.title)))));
      out.scrollIntoView({ block: 'nearest' });
    };
    return page(t(UI.signs),
      h('p', { className: 'hint' }, t(UI.signsHint)),
      ...boxes.map((b) => h('label', { className: 'tick' }, b.el, t(b.x.text))),
      h('div', { className: 'actions' }, h('button', { type: 'button', onclick: run }, t(UI.checkBtn))),
      out);
  },

  already: () => {
    const boxes = DONE.map((d) => ({ d, el: h('input', { type: 'checkbox' }) }));
    const out = h('section', { 'aria-live': 'polite' });
    const show = () => {
      const picked = boxes.filter((b) => b.el.checked).map((b) => b.d.id);
      if (!picked.length) return out.replaceChildren(error(t(UI.planNone)));
      const onlyPromised = picked.length === 1 && picked[0] === 'promised';
      const steps = stepsFor(picked);
      out.replaceChildren(
        h('h2', {}, t(UI.planResult)),
        h('ol', { className: 'plan' }, steps.map((s) => h('li', {}, t(s.text)))),
        ...(picked.includes('promised') ? [h('h2', {}, t(UI.alreadyRefuse)), copyBlock(t(CHANGED_MIND))] : []),
        ...(picked.some((id) => id === 'card' || id === 'code') ? [h('h2', {}, t(UI.bankNote)), copyBlock(t(BANK_NOTE))] : []),
        ...(onlyPromised ? [] : [h('h2', {}, t(UI.law)), h('p', {}, t(LAW))]),
        h('p', { className: 'hint' }, t(UI.source) + ': ', LINKS.flatMap(([name, href], i) =>
          [i ? ', ' : '', h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, name)])));
      out.scrollIntoView({ block: 'start' });
    };
    return page(t(UI.already),
      h('h2', {}, t(UI.nowTitle)),
      h('ul', { className: 'plan now' }, NOW.map((x) => h('li', {}, t(x)))),
      h('h2', {}, t(UI.planTitle)),
      h('p', { className: 'hint' }, t(UI.planHint)),
      ...boxes.map((b) => h('label', { className: 'tick' }, b.el, t(b.d.text))),
      h('div', { className: 'actions' }, h('button', { type: 'button', onclick: show }, t(UI.planBtn))),
      out);
  },

  friend: () => page(t(UI.friend),
    h('ol', { className: 'plan' }, FRIEND.map((x) => h('li', {}, t(x)))),
    h('h2', {}, t(UI.friendSay)), ...FRIEND_SAYS.map((x) => copyBlock(t(x))),
    alreadyLink()),

  practice: () => {
    const log = h('div', { className: 'chat', 'aria-live': 'polite' });
    const choices = h('div', { className: 'choices' });
    const seen = new Set();
    const go = (id) => {
      const n = CHAT[id];
      choices.replaceChildren();
      if (n.end) {
        log.append(h('div', { className: 'verdict ' + (id === 'refuse' ? 'low' : 'high') }, h('h2', {}, t(n.end)), h('p', {}, t(n.text))));
        choices.append(
          h('h2', {}, t(UI.tricks)),
          h('ul', { className: 'why' }, [...seen].map((x) => h('li', {}, t(TRICKS[x])))),
          h('button', { type: 'button', onclick: render }, t(UI.again)));
        return;
      }
      seen.add(n.trick);
      log.append(h('p', { className: 'bubble' }, t(n.say)));
      for (const [label, next] of n.me) {
        choices.append(h('button', {
          type: 'button',
          className: 'plain',
          onclick: () => {
            log.append(h('p', { className: 'bubble mine' }, t(label)));
            go(next);
            choices.scrollIntoView({ block: 'nearest' });
            choices.querySelector('button')?.focus({ preventScroll: true });
          },
        }, t(label)));
      }
    };
    go('start');
    return page(t(UI.practice), h('p', { className: 'hint' }, t(UI.simNote)), log, choices);
  },
};

// Which tab a route belongs to.
const SECTION = { '': '', mission: '', base: 'base', blitz: 'blitz' };
const TABS = [['', 'grid', G.navHome], ['base', 'book', G.navBase], ['blitz', 'bolt', G.navBlitz], ['help', 'buoy', G.navHelp]];

function renderTabs(current) {
  const nav = document.getElementById('tabs');
  nav.setAttribute('aria-label', t(G.navHome));
  nav.replaceChildren(...TABS.map(([id, ic, label]) =>
    h('a', { href: '#/' + id, className: 'tab', 'aria-current': id === current ? 'page' : undefined }, icon(ic), h('span', {}, t(label)))));
}

function render() {
  leave();
  const [name, arg] = location.hash.replace(/^#\/?/, '').split('/');
  const known = Object.hasOwn(pages, name);
  document.documentElement.lang = getLang();
  const view = (known ? pages[name] : pages[''])(arg);
  root.replaceChildren(...view);
  root.dataset.view = known ? name || 'home' : 'home';
  renderTabs(known ? (SECTION[name] ?? 'help') : '');
  renderStatus(document.getElementById('status'), stats(store.get()));
  document.getElementById('tagline').textContent = t(UI.tagline);
  document.getElementById('foot').textContent = t(UI.disclaimer);
  for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', String(b.dataset.lang === getLang()));
}

for (const b of document.querySelectorAll('[data-lang]')) {
  b.addEventListener('click', () => {
    setLang(b.dataset.lang);
    render();
  });
}

store.subscribe((s, unlocked) => {
  renderStatus(document.getElementById('status'), stats(s));
  toast(document.getElementById('toast'), unlocked);
});
// A reset changes the dashboard itself, not just the status bar.
const reset = store.reset;
store.reset = () => { reset(); render(); };
addEventListener('hashchange', () => {
  render();
  scrollTo(0, 0);
  root.querySelector('h1')?.focus({ preventScroll: true });
});
render();
