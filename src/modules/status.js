import { G, BADGES } from '../data/game.js';
import { h, t, icon, money, prop } from '../ui.js';

export function renderStatus(el, st) {
  const span = st.next ? st.next.min - st.rank.min : 1;
  const into = st.next ? (st.xp - st.rank.min) / span : 1;
  const bar = prop(h('div', { className: 'xpbar', role: 'progressbar', 'aria-label': 'XP', 'aria-valuemin': 0, 'aria-valuemax': st.next ? st.next.min : st.xp, 'aria-valuenow': st.xp }), '--p', (into * 100).toFixed(1) + '%');
  el.replaceChildren(
    h('div', { className: 'stat rank' },
      h('span', { className: 'label' }, t(G.rank)),
      h('strong', {}, t(st.rank.name)),
      bar,
      h('span', { className: 'sub num' }, st.xp + ' XP', st.next ? ` · ${st.next.min - st.xp} ${t(G.xpTo)} «${t(st.next.name)}»` : ` · ${t(G.xpMax)}`)),
    h('div', { className: 'stat' },
      h('span', { className: 'label' }, t(G.balance)),
      h('strong', { className: 'num' + (st.balance < 100000 ? ' down' : '') }, money(st.balance))),
    h('div', { className: 'stat' },
      h('span', { className: 'label' }, t(G.index)),
      h('strong', { className: 'num' }, st.index + '%')),
  );
}

// Short notice for newly unlocked badges.
export function toast(el, ids) {
  for (const id of ids) {
    const b = BADGES.find((x) => x.id === id);
    if (!b) continue;
    const item = h('div', { className: 'toast-item' }, icon(b.icon), h('div', {}, h('span', { className: 'label' }, t(G.badgeNew)), h('strong', {}, t(b.name))));
    el.append(item);
    setTimeout(() => item.classList.add('out'), 3600);
    setTimeout(() => item.remove(), 4200);
  }
}
