import { G, BADGES } from '../data/game.js?v=21';
import { h, t, icon, money, prop } from '../ui.js?v=21';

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

// Newly unlocked badges, one at a time: each glides in, holds, then glides out before the next.
const queue = [];
let busy = false;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

function next(el) {
  const b = queue.shift();
  if (!b) { busy = false; return; }
  busy = true;
  const item = h('a', { href: '#/badges', className: 'toast-item' },
    h('span', { className: 'bi' }, icon(b.icon)),
    h('span', {}, h('span', { className: 'label' }, t(G.badgeNew)), h('strong', {}, t(b.name)), h('span', { className: 'how' }, t(b.how))));
  el.append(item);
  const calm = reduce.matches;
  requestAnimationFrame(() => requestAnimationFrame(() => item.classList.add('in')));
  setTimeout(() => {
    item.classList.remove('in');
    item.classList.add('out');
    setTimeout(() => { item.remove(); next(el); }, calm ? 0 : 520);
  }, calm ? 2600 : 3200);
}

export function toast(el, ids, delay = 0) {
  for (const id of ids) {
    const b = BADGES.find((x) => x.id === id);
    if (b) queue.push(b);
  }
  if (!busy && queue.length) {
    busy = true;
    setTimeout(() => next(el), delay);
  }
}
