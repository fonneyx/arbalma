// Opening splash: logo, then the ARBALMA wordmark, then one line rising from below.
// It plays on a device's first visit only; later visits go straight to the page.
// It closes on its own, or on a tap, click or key press.
import { riseLetters } from './ui.js?v=28';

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
  const root = document.documentElement;
  // Seen before on this device: no splash, so a demo reload or a return visit starts at once.
  if (last !== null) { root.classList.remove('intro-on'); el.remove(); return; }
  const i = nextLine(last);
  try { localStorage.setItem(KEY, String(i)); } catch { /* storage blocked */ }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const line = document.getElementById('intro-line');
  if (line) { line.textContent = LINES[i]; riseLetters(line, reduce ? 0 : 2500); }
  riseLetters(el.querySelector('.intro-word'), reduce ? 0 : 1650);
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
    setTimeout(() => el.remove(), reduce ? 0 : 700);
  };
  timer = setTimeout(close, reduce ? 1800 : 4900);
  el.addEventListener('click', close);
  addEventListener('keydown', close);
}
