import { missionById } from '../data/missions.js?v=29';
import { SCAMS } from '../data/scams.js?v=29';
import { G, CAT_NAMES } from '../data/game.js?v=29';
import { recordMission, missionXp } from '../state/progress.js?v=29';
import { store } from '../state/store.js?v=29';
import { h, t, icon, money, onLeave, prop, calm, riseLetters } from '../ui.js?v=29';

const initials = (name) => name.replace(/[«»"()·]/g, ' ').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

// What the consequence would look like on the student's own screens.
function consequence(n) {
  const loss = h('div', { className: 'art loss' }, icon('arrow'),
    h('span', {}, h('strong', {}, t(G.artLoss)), h('span', {}, t(G.sim))),
    h('strong', { className: 'num sum' }, '−' + money(n.loss)));
  if (n.kind !== 'legal') return h('div', { className: 'arts' }, loss);
  return h('div', { className: 'arts' },
    h('div', { className: 'art freeze' }, icon('lock'), h('span', {}, h('strong', {}, t(G.artFreeze)), h('span', {}, t(G.artFreezeSub))), h('strong', { className: 'num sum' }, money(n.loss))),
    h('div', { className: 'art legal' }, icon('info'), h('span', {}, h('strong', {}, t(G.artLegal)), h('span', {}, t(G.artLegalSub)))));
}

export function simulator(id) {
  const m = missionById(id);
  if (!m) { location.hash = '#/'; return []; }

  const timers = new Set();
  const later = (fn, ms) => { const x = setTimeout(() => { timers.delete(x); fn(); }, calm() ? Math.min(ms, 150) : ms); timers.add(x); return x; };
  let tick = null;
  const stopClock = () => { if (tick) clearInterval(tick); tick = null; };
  onLeave(() => { for (const x of timers) clearTimeout(x); timers.clear(); stopClock(); });

  let risky = false;
  let warned = false;

  const status = h('span', { className: 'cstatus' }, t(m.status));
  const log = h('div', { className: 'log', role: 'log', 'aria-live': 'polite', 'aria-label': t(m.contact) });
  const clock = h('div', { className: 'clock', hidden: true });
  const choices = h('div', { className: 'choices' });
  const after = h('div', { className: 'after' });

  const phone = h('section', { className: 'phone', 'aria-label': t(G.sim) },
    h('header', { className: 'chead' },
      h('a', { href: '#/', className: 'cback', 'aria-label': t(G.toMissions) }, icon('arrow')),
      h('span', { className: 'avatar', 'aria-hidden': 'true' }, initials(t(m.contact))),
      h('span', { className: 'cwho' }, h('strong', {}, t(m.contact)), status),
      h('span', { className: 'simtag' }, t(G.sim))),
    log,
    h('div', { className: 'composer' }, clock, choices));

  const scroll = () => { log.scrollTop = log.scrollHeight; };
  const add = (el) => { log.append(el); scroll(); return el; };

  function message(n) {
    switch (n.from) {
      case 'push':
        return h('div', { className: 'msg push' }, icon('bell'), h('div', {}, h('span', { className: 'label' }, t(n.name)), h('p', {}, t(n.say))));
      case 'link':
        return h('div', { className: 'msg them linkcard' },
          h('span', { className: 'url' }, icon('globe'), n.url),
          h('strong', {}, t(n.title)),
          h('p', {}, t(n.say)));
      case 'form':
        return h('div', { className: 'msg page' },
          h('span', { className: 'url' }, icon('lock'), n.url),
          h('strong', {}, t(n.title)),
          h('p', {}, t(n.say)),
          h('span', { className: 'field', 'aria-hidden': 'true' }),
          h('span', { className: 'field short', 'aria-hidden': 'true' }));
      case 'call':
        return h('div', { className: 'msg call' }, icon('phone'), h('div', {}, h('span', { className: 'label' }, t(G.incoming)), h('strong', { className: 'num' }, n.url), h('p', {}, t(n.say))));
      case 'sys':
        return h('div', { className: 'msg sys' }, icon('info'), h('div', {}, h('span', { className: 'label' }, t(G.hint)), h('p', {}, t(n.say))));
      default:
        return h('div', { className: 'msg them' }, n.name ? h('span', { className: 'label' }, t(n.name)) : null, h('p', {}, t(n.say)));
    }
  }

  function startClock(n) {
    const total = n.timer * 1000;
    const end = Date.now() + total;
    const num = h('strong', { className: 'num' });
    const bar = h('span', { className: 'drain' });
    // WCAG 2.2.1: the pressure is part of the lesson, but anyone can switch it off.
    const off = h('button', { type: 'button', className: 'clock-off', onclick: () => {
      stopClock();
      clock.hidden = true;
      if (!warned) { warned = true; add(h('p', { className: 'note' }, t(G.timeoutNote))); }
      choices.querySelector('button')?.focus({ preventScroll: true });
    } }, t(G.noTimer));
    clock.replaceChildren(icon('clock'), h('span', {}, t(G.replyIn), ' ', num, ' ', t(G.sec)), off, bar);
    clock.hidden = false;
    const draw = () => {
      const left = Math.max(0, end - Date.now());
      num.textContent = Math.ceil(left / 1000);
      prop(bar, '--p', (left / total * 100).toFixed(1) + '%');
      clock.classList.toggle('hot', left < 6000);
      if (left <= 0) {
        stopClock();
        clock.hidden = true;
        choices.replaceChildren();
        if (!warned) { warned = true; add(h('p', { className: 'note' }, t(G.timeoutNote))); }
        go(n.timeout);
      }
    };
    draw();
    tick = setInterval(draw, 200);
  }

  function ask(n) {
    choices.replaceChildren(...n.me.map((c) => h('button', {
      type: 'button',
      className: 'pick',
      onclick: () => {
        stopClock();
        clock.hidden = true;
        choices.replaceChildren();
        if (c.risk) risky = true;
        add(h('div', { className: n.from === 'them' ? 'msg mine' : 'msg act' }, h('p', {}, t(c.say))));
        later(() => go(c.go), 350);
      },
    }, t(c.say))));
    if (n.timer) startClock(n);
    requestAnimationFrame(scroll);
    choices.querySelector('button')?.focus({ preventScroll: true });
  }

  function go(nodeId) {
    const n = m.nodes[nodeId];
    if (n.end) return finish(n);
    const typed = n.from === 'them';
    let dot = null;
    if (typed) {
      status.textContent = t(G.typing);
      status.classList.add('typing');
      dot = add(h('div', { className: 'msg them dots', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')));
    }
    const wait = typed ? Math.min(2200, 700 + t(n.say).length * 12) : 500;
    later(() => {
      dot?.remove();
      status.textContent = t(m.status);
      status.classList.remove('typing');
      add(message(n));
      if (n.next) later(() => go(n.next), 600);
      else ask(n);
    }, wait);
  }

  function finish(n) {
    const res = n.end === 'fail' ? 'fail' : risky ? 'saved' : 'safe';
    const before = store.get().missions[m.id];
    store.update((s) => recordMission(s, m.id, res, n.loss));
    const kept = store.get().missions[m.id];
    const got = missionXp(m, res);
    const entry = SCAMS.find((e) => e.mission === m.id);

    const outcome = n.end === 'fail'
      ? h('section', { className: 'outcome fail k-' + n.kind },
        h('h2', { tabIndex: -1 }, t(n.head)),
        consequence(n),
        h('ul', {}, n.lines.map((x) => h('li', {}, t(x)))),
        h('p', { className: 'calm' }, t(G.failNote), ' ', t(G.wayBack)))
      : h('section', { className: 'outcome ' + res },
        h('h2', { tabIndex: -1 }, icon('shield'), t(n.head)),
        h('p', {}, t(n.text)),
        res === 'saved' ? h('p', { className: 'calm' }, t(G.savedNote)) : null);

    after.replaceChildren(
      outcome,
      h('p', { className: 'xpline' },
        h('strong', { className: 'num' }, '+' + got + ' XP'),
        before && kept.res !== res ? h('span', {}, ' · ', t(G.xpBest), ': ', t(G['res_' + kept.res])) : null),
      h('section', { className: 'debrief' },
        h('h2', {}, t(G.debrief), h('span', { className: 'chip' }, t(CAT_NAMES[m.cat]))),
        h('h3', {}, t(G.flags)),
        h('ul', { className: 'flags' }, m.flags.map((x) => h('li', {}, t(x)))),
        h('h3', {}, t(G.rules)),
        h('ul', { className: 'rules' }, m.rules.map((x) => h('li', {}, icon('check'), t(x))))),
      h('div', { className: 'actions' },
        h('a', { href: '#/', className: 'btn primary' }, t(G.toMissions)),
        h('button', { type: 'button', className: 'btn', onclick: () => dispatchEvent(new HashChangeEvent('hashchange')) }, t(G.replay))),
      h('nav', { className: 'more' },
        entry ? h('a', { href: '#/base/' + entry.id, className: 'go' }, icon('book'), h('strong', {}, t(G.learnMore)), h('span', {}, t(entry.title))) : null,
        h('a', { href: '#/already', className: 'go help' }, icon('buoy'), h('strong', {}, t(G.realLife)), h('span', {}, t(G.realLifeSub)))),
    );
    for (const el of after.querySelectorAll('h2')) riseLetters(el);
    after.querySelector('h2')?.focus({ preventScroll: true });
    later(() => after.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' }), 50);
  }

  // Bring the whole messenger into view under the sticky header.
  later(() => { phone.scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' }); go('start'); }, 300);

  return [
    h('a', { href: '#/', className: 'back' }, '← ', t(G.toMissions)),
    h('h1', { tabIndex: -1, className: 'mission-h' }, t(m.title)),
    h('p', { className: 'hint' }, icon('info'), t(G.simNote)),
    phone,
    after,
  ];
}
