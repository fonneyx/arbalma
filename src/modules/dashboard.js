import { MISSIONS } from '../data/missions.js';
import { G, CAT_NAMES, LEVELS, BADGES } from '../data/game.js';
import { stats, missionXp } from '../state/progress.js';
import { store } from '../state/store.js';
import { h, t, icon } from '../ui.js';

const CAT_ICON = { drop: 'card', phish: 'link', social: 'phone', job: 'grid', invest: 'bolt' };

const meta = (m) => h('p', { className: 'meta' },
  h('span', { className: 'chip' }, t(CAT_NAMES[m.cat])),
  h('span', {}, t(LEVELS[m.level - 1])),
  h('span', { className: 'num' }, '+' + m.xp + ' XP'));

// First line of the mission, as it would look in the messenger.
function preview(m) {
  const n = m.nodes.start;
  if (n.from === 'call') {
    return h('div', { className: 'peek call' }, icon('phone'), h('div', {}, h('strong', {}, n.url), h('span', {}, t(n.say))));
  }
  return h('div', { className: 'peek' },
    h('span', { className: 'who' }, t(m.contact)),
    h('p', {}, t(n.say)));
}

function resultTag(r) {
  if (!r) return h('span', { className: 'tag new' }, t(G.res_new));
  return h('span', { className: 'tag ' + r.res }, icon(r.res === 'fail' ? 'x' : 'check'), t(G['res_' + r.res]));
}

export function dashboard() {
  const s = store.get();
  const st = stats(s);
  const next = MISSIONS.find((m) => !s.missions[m.id]);

  const feature = next
    ? h('section', { className: 'feature', 'aria-label': t(G.nextAria) },
      h('h2', {}, t(next.title)),
      meta(next),
      preview(next),
      h('a', { href: '#/mission/' + next.id, className: 'btn primary' }, t(G.start), icon('arrow')))
    : h('section', { className: 'feature done' }, h('h2', {}, icon('shield'), t(G.allDone)));

  const list = h('ol', { className: 'missions' }, MISSIONS.map((m) => {
    const r = s.missions[m.id];
    return h('li', {},
      h('a', { href: '#/mission/' + m.id, className: 'mission' + (r ? ' played' : '') },
        h('span', { className: 'mi' }, icon(CAT_ICON[m.cat])),
        h('span', { className: 'mt' },
          h('strong', {}, t(m.title)),
          h('span', { className: 'teaser' }, t(m.teaser)),
          meta(m)),
        h('span', { className: 'mr' }, resultTag(r), r ? h('span', { className: 'num xp' }, missionXp(m, r.res) + ' / ' + m.xp + ' XP') : null)));
  }));

  const badges = h('ul', { className: 'badges' }, BADGES.map((b) => {
    const on = s.seen.includes(b.id);
    return h('li', { className: on ? 'on' : 'off' },
      h('span', { className: 'bi' }, icon(on ? b.icon : 'lock')),
      h('strong', {}, t(b.name)),
      h('span', {}, t(b.how)));
  }));

  const reset = h('button', {
    type: 'button',
    className: 'plain small',
    onclick: () => { if (confirm(t(G.resetAsk))) store.reset(); },
  }, t(G.reset));

  return [
    h('h1', { tabIndex: -1, className: 'hero' }, t(G.homeTitle)),
    h('p', { className: 'lead' }, t(G.homeLead)),
    feature,
    h('h2', {}, t(G.missions)),
    list,
    h('nav', { className: 'more', 'aria-label': t(G.more) },
      h('a', { href: '#/base', className: 'go' }, icon('book'), h('strong', {}, t(G.navBase)), h('span', {}, t(G.baseCard)), h('span', { className: 'num side' }, st.read + ' / ' + st.readTotal)),
      h('a', { href: '#/blitz', className: 'go' }, icon('bolt'), h('strong', {}, t(G.navBlitz)), h('span', {}, t(G.blitzCard)), h('span', { className: 'num side' }, t(G.best) + ': ' + st.blitzBest)),
      h('a', { href: '#/help', className: 'go help' }, icon('buoy'), h('strong', {}, t(G.navHelp)), h('span', {}, t(G.helpCard)))),
    h('h2', {}, t(G.badges), h('span', { className: 'count num' }, s.seen.length + ' / ' + BADGES.length)),
    badges,
    h('p', { className: 'hint store' }, icon('lock'), t(G.stored), ' ', reset),
  ];
}
