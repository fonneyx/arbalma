import { CARDS } from '../data/blitz.js?v=16';
import { G, KIND_NAMES } from '../data/game.js?v=16';
import { recordBlitz } from '../state/progress.js?v=16';
import { store } from '../state/store.js?v=16';
import { h, t, icon, onLeave, prop, riseLetters } from '../ui.js?v=16';

export const ROUND = 60;
export const mult = (streak) => Math.min(3, streak + 1);

function shuffle(a) {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
}

// Body text with the clue wrapped in <mark>.
function marked(card) {
  const body = t(card.body);
  const clue = card.clue ? t(card.clue) : '';
  const at = clue ? body.indexOf(clue) : -1;
  if (at < 0) return [body];
  return [body.slice(0, at), h('mark', {}, clue), body.slice(at + clue.length)];
}

// Kind and sender, without repeating the sender when it is just the kind ("Ссылка · Ссылка").
function label(card) {
  const kind = t(KIND_NAMES[card.kind]);
  const from = t(card.from);
  return h('span', { className: 'kind' }, from === kind ? kind : kind + ' · ' + from);
}

export function blitz() {
  const stage = h('div', { className: 'blitz' });
  let tick = null;
  let keys = null;
  const stop = () => {
    if (tick) clearInterval(tick);
    tick = null;
  };
  onLeave(() => { stop(); if (keys) removeEventListener('keydown', keys); });

  function idle() {
    const best = store.get().blitz.best;
    stage.replaceChildren(
      h('div', { className: 'blitz-idle' },
        h('p', {}, t(G.blitzLead)),
        h('p', { className: 'hint' }, t(G.keys)),
        h('p', { className: 'num bestline' }, t(G.best), ': ', h('strong', {}, String(best))),
        h('button', { type: 'button', className: 'btn primary big', onclick: play }, icon('bolt'), t(G.go))));
    stage.querySelector('button').focus({ preventScroll: true });
  }

  function play() {
    const deck = shuffle(CARDS);
    let left = ROUND * 1000;
    let last = Date.now();
    let score = 0;
    let streak = 0;
    let top = 1;
    let correct = 0;
    let answered = 0;
    let card = null;
    let open = false;

    const timeNum = h('strong', { className: 'num' });
    const timeBar = h('span', { className: 'drain' });
    const scoreNum = h('strong', { className: 'num' }, '0');
    const comboNum = h('strong', { className: 'num combo' }, 'x1');
    const slot = h('div', { className: 'slot' });
    const scamBtn = h('button', { type: 'button', className: 'btn answer say-scam', onclick: () => answer(true) }, icon('x'), t(G.scam));
    const fineBtn = h('button', { type: 'button', className: 'btn answer say-fine', onclick: () => answer(false) }, icon('check'), t(G.fine));
    const buttons = h('div', { className: 'answers' }, scamBtn, fineBtn);

    stage.replaceChildren(
      h('div', { className: 'hud' },
        h('span', { className: 'clock' }, icon('clock'), h('span', { className: 'sr' }, t(G.time)), timeNum, timeBar),
        h('span', {}, h('span', { className: 'label' }, t(G.score)), ' ', scoreNum),
        comboNum),
      slot,
      buttons);

    const drawTime = () => {
      timeNum.textContent = Math.ceil(left / 1000);
      prop(timeBar, '--p', (left / (ROUND * 10)).toFixed(1) + '%');
      timeNum.parentElement.classList.toggle('hot', left < 10000);
    };
    const run = () => {
      last = Date.now();
      stop();
      tick = setInterval(() => {
        const now = Date.now();
        left -= now - last;
        last = now;
        if (left <= 0) { left = 0; drawTime(); over(t(G.over)); return; }
        drawTime();
      }, 100);
    };

    function deal() {
      open = false;
      card = deck.shift();
      if (!card) return over(t(G.deckDone));
      slot.replaceChildren(h('article', { className: 'bcard' },
        label(card),
        h('p', { className: 'body' + (card.kind === 'link' ? ' url-body' : '') }, t(card.body))));
      scamBtn.disabled = false;
      fineBtn.disabled = false;
      scamBtn.focus({ preventScroll: true });
      run();
    }

    function answer(saysScam) {
      if (!card || open) return;
      stop();
      open = true;
      answered += 1;
      const ok = saysScam === card.scam;
      if (ok) {
        score += 10 * mult(streak);
        streak += 1;
        correct += 1;
        top = Math.max(top, mult(streak - 1));
      } else streak = 0;
      scoreNum.textContent = score;
      comboNum.textContent = 'x' + mult(streak);
      comboNum.classList.toggle('up', streak >= 2);
      scamBtn.disabled = true;
      fineBtn.disabled = true;
      const nextBtn = h('button', { type: 'button', className: 'btn primary', onclick: deal }, t(G.nextCard), icon('arrow'));
      slot.replaceChildren(h('article', { className: 'bcard ' + (ok ? 'ok' : 'miss') + (card.scam ? ' is-scam' : ' is-fine') },
        label(card),
        h('p', { className: 'body' + (card.kind === 'link' ? ' url-body' : '') }, marked(card)),
        h('p', { className: 'verdict-line' }, icon(ok ? 'check' : 'x'), h('strong', {}, t(ok ? G.right : G.wrong)), ' · ', t(card.scam ? G.wasScam : G.wasFine)),
        h('p', { className: 'reason' }, t(card.why)),
        nextBtn));
      nextBtn.focus({ preventScroll: true });
    }

    function over(why) {
      stop();
      open = true;
      card = null;
      store.update((s) => recordBlitz(s, { score, correct, combo: top }));
      const best = store.get().blitz.best;
      stage.replaceChildren(h('div', { className: 'blitz-over' },
        h('h2', { tabIndex: -1 }, why),
        h('p', { className: 'big num' }, score),
        h('dl', { className: 'facts' },
          h('div', {}, h('dt', {}, t(G.correct)), h('dd', { className: 'num' }, correct + ' / ' + answered)),
          h('div', {}, h('dt', {}, t(G.comboMax)), h('dd', { className: 'num' }, 'x' + top)),
          h('div', {}, h('dt', {}, t(G.best)), h('dd', { className: 'num' }, String(best)))),
        h('div', { className: 'actions' },
          h('button', { type: 'button', className: 'btn primary', onclick: play }, t(G.again)),
          h('a', { href: '#/base', className: 'btn' }, t(G.navBase)))));
      riseLetters(stage.querySelector('h2'));
      stage.querySelector('h2').focus({ preventScroll: true });
    }

    if (keys) removeEventListener('keydown', keys);
    keys = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (!open && card && e.key === 'ArrowLeft') { e.preventDefault(); answer(true); }
      if (!open && card && e.key === 'ArrowRight') { e.preventDefault(); answer(false); }
    };
    addEventListener('keydown', keys);
    drawTime();
    deal();
  }

  idle();
  return [h('h1', { tabIndex: -1 }, t(G.blitzTitle)), stage];
}
