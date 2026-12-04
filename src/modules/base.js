import { SCAMS } from '../data/scams.js?v=22';
import { CATEGORIES, missionById } from '../data/missions.js?v=22';
import { G, CAT_NAMES } from '../data/game.js?v=22';
import { recordRead, READ_XP } from '../state/progress.js?v=22';
import { store } from '../state/store.js?v=22';
import { h, t, icon } from '../ui.js?v=22';

const text = (e) => [e.title, e.essence, e.result, ...e.flags].map((x) => t(x)).join(' ').toLowerCase();

export function base(openId) {
  let cat = 'all';
  const field = h('input', { type: 'search', id: 'q', placeholder: t(G.search), autocomplete: 'off', 'aria-controls': 'scams' });
  const count = h('p', { className: 'hint', 'aria-live': 'polite' });
  const list = h('div', { id: 'scams', className: 'scams' });

  const entry = (e) => {
    const read = store.get().read.includes(e.id);
    const tag = h('span', { className: 'tag ' + (read ? 'safe' : 'new') }, read ? [icon('check'), t(G.learned)] : '+' + READ_XP + ' XP');
    const box = h('details', {
      id: 'scam-' + e.id,
      className: 'scam',
      open: e.id === openId,
      ontoggle: () => {
        if (!box.open || store.get().read.includes(e.id)) return;
        store.update((s) => recordRead(s, e.id));
        tag.className = 'tag safe';
        tag.replaceChildren(icon('check'), t(G.learned));
      },
    },
    h('summary', {}, h('span', { className: 'chip' }, t(CAT_NAMES[e.cat])), h('strong', {}, t(e.title)), tag),
    h('div', { className: 'body' },
      h('h3', {}, t(G.essence)), h('p', {}, t(e.essence)),
      h('h3', {}, t(G.flags)), h('ul', { className: 'flags' }, e.flags.map((x) => h('li', {}, t(x)))),
      h('h3', {}, t(G.result)), h('p', {}, t(e.result)),
      h('a', { href: '#/mission/' + e.mission, className: 'btn primary' }, t(G.practise), ': ', t(missionById(e.mission).title))));
    return box;
  };

  const draw = () => {
    const q = field.value.trim().toLowerCase();
    const shown = SCAMS.filter((e) => (cat === 'all' || e.cat === cat) && (!q || text(e).includes(q)));
    list.replaceChildren(...(shown.length ? shown.map(entry) : [h('p', { className: 'empty' }, t(G.nothing))]));
    count.textContent = t(G.found) + ': ' + shown.length;
  };

  const chips = h('div', { className: 'filters', role: 'group', 'aria-label': t(G.all) });
  const chip = (id, label) => h('button', {
    type: 'button',
    className: 'filter',
    'aria-pressed': String(id === cat),
    onclick: () => {
      cat = id;
      for (const b of chips.children) b.setAttribute('aria-pressed', String(b === chipEls[id]));
      draw();
    },
  }, label);
  const chipEls = { all: chip('all', t(G.all)) };
  for (const c of CATEGORIES) chipEls[c] = chip(c, t(CAT_NAMES[c]));
  chips.append(...Object.values(chipEls));

  field.addEventListener('input', draw);
  draw();
  if (openId) setTimeout(() => document.getElementById('scam-' + openId)?.scrollIntoView({ block: 'start' }), 0);

  return [
    h('h1', { tabIndex: -1 }, t(G.baseTitle)),
    h('p', { className: 'lead' }, t(G.baseLead)),
    h('div', { className: 'search' }, icon('search'), h('label', { htmlFor: 'q', className: 'sr' }, t(G.search)), field),
    chips,
    count,
    list,
  ];
}
