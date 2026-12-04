import { G, BADGES } from '../data/game.js?v=29';
import { store } from '../state/store.js?v=29';
import { h, t, icon, prop } from '../ui.js?v=29';

const card = (b, on) => h('li', { className: on ? 'on' : 'off' },
  h('span', { className: 'bi' }, icon(on ? b.icon : 'lock')),
  h('strong', {}, t(b.name)),
  h('span', {}, t(b.how)));

export function badges() {
  const s = store.get();
  const got = BADGES.filter((b) => s.seen.includes(b.id));
  const rest = BADGES.filter((b) => !s.seen.includes(b.id));
  const bar = prop(h('div', { className: 'xpbar', role: 'progressbar', 'aria-label': t(G.earned), 'aria-valuemin': 0, 'aria-valuemax': BADGES.length, 'aria-valuenow': got.length }),
    '--p', (got.length / BADGES.length * 100).toFixed(1) + '%');

  const reset = h('button', {
    type: 'button',
    className: 'plain small',
    onclick: () => { if (confirm(t(G.resetAsk))) store.reset(); },
  }, t(G.reset));

  return [
    h('h1', { tabIndex: -1 }, t(G.badges)),
    h('p', { className: 'lead' }, t(G.badgesLead)),
    h('div', { className: 'badge-total' }, h('strong', { className: 'num' }, got.length + ' / ' + BADGES.length), bar),
    ...(got.length ? [h('h2', {}, t(G.earned)), h('ul', { className: 'badges' }, got.map((b) => card(b, true)))] : []),
    ...(rest.length ? [h('h2', {}, t(G.locked)), h('ul', { className: 'badges' }, rest.map((b) => card(b, false)))] : []),
    h('p', { className: 'hint store' }, icon('lock'), t(G.stored), ' ', reset),
  ];
}
