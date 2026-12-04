import { SIGNS, rate } from './checker.js?v=28';
import { UI, REQUESTS, DONE, NOW, stepsFor, CHANGED_MIND, BANK_NOTE, LAW, LINKS, FRIEND, FRIEND_SAYS, TRICKS, CHAT } from './content.js?v=28';
import { G } from './data/game.js?v=28';
import { h, t, icon, getLang, setLang, leave, riseLetters } from './ui.js?v=28';
import { stats } from './state/progress.js?v=28';
import { store } from './state/store.js?v=28';
import { renderStatus, toast } from './modules/status.js?v=28';
import { dashboard } from './modules/dashboard.js?v=28';
import { simulator } from './modules/simulator.js?v=28';
import { base } from './modules/base.js?v=28';
import { blitz } from './modules/blitz.js?v=28';
import { badges } from './modules/badges.js?v=28';
import { welcomeStats, welcomeTest } from './modules/welcome.js?v=28';
import { playIntro } from './intro.js?v=28';
import { startGlobe } from './globe.js?v=28';

const root = document.getElementById('app');
// Ticked boxes on «Я уже согласился»; kept in memory only, so they vanish when the tab closes.
let planPicked = [];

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
  badges: () => badges(),
  start: () => welcomeStats(),
  test: () => welcomeTest(),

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
    const boxes = DONE.map((d) => ({ d, el: h('input', { type: 'checkbox', checked: planPicked.includes(d.id) }) }));
    const out = h('section', { 'aria-live': 'polite' });
    const show = () => {
      const picked = boxes.filter((b) => b.el.checked).map((b) => b.d.id);
      if (!picked.length) return out.replaceChildren(error(t(UI.planNone)));
      planPicked = picked;
      location.hash = '#/plan';
    };
    return page(t(UI.already),
      h('h2', {}, t(UI.nowTitle)),
      h('ul', { className: 'plan now' }, NOW.map((x) => h('li', {}, t(x)))),
      h('h2', {}, t(UI.planTitle)),
      h('p', { className: 'hint' }, t(UI.planHint)),
      ...boxes.map((b) => h('label', { className: 'tick' }, b.el, t(b.d.text))),
      h('div', { className: 'actions' }, h('button', { type: 'button', className: 'btn primary', onclick: show }, t(UI.planBtn))),
      out);
  },

  // The plan opens as its own page. The ticked answers live only in memory, never in the address or storage.
  plan: () => {
    const picked = planPicked;
    if (!picked.length) { location.replace('#/already'); return []; }
    const onlyPromised = picked.length === 1 && picked[0] === 'promised';
    return [
      h('a', { href: '#/already', className: 'back' }, '← ' + t(UI.back)),
      h('h1', { tabIndex: -1 }, t(UI.planResult)),
      h('ol', { className: 'plan' }, stepsFor(picked).map((x) => h('li', {}, t(x.text)))),
      ...(picked.includes('promised') ? [h('h2', {}, t(UI.alreadyRefuse)), copyBlock(t(CHANGED_MIND))] : []),
      ...(picked.some((id) => id === 'card' || id === 'code') ? [h('h2', {}, t(UI.bankNote)), copyBlock(t(BANK_NOTE))] : []),
      ...(onlyPromised ? [] : [h('h2', {}, t(UI.law)), h('p', {}, t(LAW))]),
      h('p', { className: 'hint' }, t(UI.source) + ': ', LINKS.flatMap(([name, href], i) =>
        [i ? ', ' : '', h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, name)])),
    ];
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
const SECTION = { '': '', mission: '', base: 'base', blitz: 'blitz', badges: 'badges', start: null, test: null };
const TABS = [['', 'grid', G.navHome], ['base', 'book', G.navBase], ['blitz', 'bolt', G.navBlitz], ['badges', 'medal', G.badges], ['help', 'buoy', G.navHelp]];

// Fluid tabs: the links are built once, and a pill glides under the active one.
let pill = null;
function placePill(animate) {
  const nav = document.getElementById('tabs');
  const on = nav.querySelector('.tab[aria-current="page"]');
  if (!pill) return;
  pill.classList.toggle('still', !animate);
  pill.hidden = !on;
  if (!on) return;
  pill.style.setProperty('--x', on.offsetLeft + 'px');
  pill.style.setProperty('--y', on.offsetTop + 'px');
  pill.style.setProperty('--w', on.offsetWidth + 'px');
  pill.style.setProperty('--h', on.offsetHeight + 'px');
}

function renderTabs(current) {
  const nav = document.getElementById('tabs');
  nav.setAttribute('aria-label', t(G.navHome));
  if (!pill) {
    pill = h('span', { className: 'tab-pill', 'aria-hidden': 'true' });
    nav.replaceChildren(pill, ...TABS.map(([id, ic]) => h('a', { href: '#/' + id, className: 'tab' }, icon(ic), h('span'))));
    addEventListener('resize', () => placePill(false));
    requestAnimationFrame(() => placePill(false));
  }
  const links = nav.querySelectorAll('.tab');
  TABS.forEach(([id, , label], i) => {
    links[i].querySelector('span').textContent = t(label);
    if (id === current) links[i].setAttribute('aria-current', 'page');
    else links[i].removeAttribute('aria-current');
  });
  placePill(true);
}

function render() {
  leave();
  const [name, arg] = location.hash.replace(/^#\/?/, '').split('/');
  const known = Object.hasOwn(pages, name);
  document.documentElement.lang = getLang();
  const view = (known ? pages[name] : pages[''])(arg);
  root.replaceChildren(...view);
  root.dataset.view = known ? name || 'home' : 'home';
  for (const el of root.querySelectorAll('h1, h2')) riseLetters(el);
  renderTabs(known ? (name in SECTION ? SECTION[name] : 'help') : '');
  renderStatus(document.getElementById('status'), stats(store.get()));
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
  // After a mission the outcome shows first; badges follow it.
  toast(document.getElementById('toast'), unlocked, root.dataset.view === 'mission' ? 900 : 200);
});
// A reset changes the dashboard itself, not just the status bar.
const reset = store.reset;
store.reset = () => { reset(); render(); };
addEventListener('hashchange', () => {
  render();
  scrollTo(0, 0);
  root.querySelector('h1')?.focus({ preventScroll: true });
});
// Opening the site on its front page (no address, or #/) goes through the figures and the chat test first.
// Inside the app the Missions tab still leads to #/ as before; this runs only on page load.
if (/^#?\/?$/.test(location.hash)) history.replaceState(null, '', '#/start');
startGlobe();
playIntro();
render();
