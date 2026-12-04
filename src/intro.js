// Opening splash: logo, then the ARBALMA wordmark, then one line rising from below.
// The line changes on every visit. The whole splash lasts about three seconds,
// and closes earlier on a tap, click or key press.
import { riseLetters } from './ui.js?v=29';

export const LINES = ['Tek özıñe sen', 'eşkımge senbe.', 'aldanyp qalma'];
const KEY = 'introLine';

// Next line after the one shown last time; the index alone is kept in localStorage.
export function nextLine(last) {
  const i = Number.parseInt(last, 10);
  return Number.isInteger(i) && i >= 0 && i < LINES.length ? (i + 1) % LINES.length : Math.floor(Math.random() * LINES.length);
}

export function playIntro() {
  const el = document.getElementById('intro');
  if (!el) return;
  let last = null;
  try { last = localStorage.getItem(KEY); } catch { /* storage blocked */ }
  const i = nextLine(last);
  try { localStorage.setItem(KEY, String(i)); } catch { /* storage blocked */ }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const line = document.getElementById('intro-line');
  if (line) { line.textContent = LINES[i]; riseLetters(line, reduce ? 0 : 650); }
  riseLetters(el.querySelector('.intro-word'), reduce ? 0 : 250);
  const root = document.documentElement;
  root.classList.add('intro-on');
  let done = false;
  let timer = 0;
  const close = () => {
    if (done) return;
    done = true;
    clearTimeout(timer);
    removeEventListener('keydown', close);
    el.classList.add('out');
    root.classList.remove('intro-on');
    setTimeout(() => el.remove(), reduce ? 0 : 500);
  };
  timer = setTimeout(close, reduce ? 1200 : 2800);
  el.addEventListener('click', close);
  addEventListener('keydown', close);
}
