// Shared UI helpers: language, element builder, icons and screen cleanup.
let lang = 'ru';
try { if (localStorage.getItem('lang') === 'kk') lang = 'kk'; } catch { /* storage blocked */ }

export const getLang = () => lang;
export function setLang(next) {
  lang = next;
  try { localStorage.setItem('lang', lang); } catch { /* storage blocked */ }
}
export const t = (s) => s[lang];

// Text always goes in as text nodes, never as HTML.
export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k in el) el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat().filter((x) => x !== null && x !== undefined && x !== false));
  return el;
}

// One stroke family, 24px grid. Decorative unless a label is passed.
const PATHS = {
  shield: 'M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z',
  flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
  card: 'M3 6h18v12H3zM3 10h18M7 15h4',
  snow: 'M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18',
  eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5zM4 19a2 2 0 0 1 2-2h13',
  undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
  clock: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  chat: 'M4 5h16v11H9l-5 4V5z',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  check: 'M5 12l5 5L20 7',
  x: 'M6 6l12 12M18 6L6 18',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  buoy: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6',
  bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4l2-2zM10 20a2 2 0 0 0 4 0',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z',
  lock: 'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3',
  info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5v.5',
  medal: 'M8 2.5h8l-2.5 6.2h-3L8 2.5zM12 9.5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM12 13l1.1 2.2 2.4.3-1.8 1.6.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.6 2.4-.3z',
};

export function icon(name, label) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', 'icon');
  if (label) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', label); } else svg.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS(ns, 'path');
  p.setAttribute('d', PATHS[name] ?? PATHS.info);
  svg.append(p);
  return svg;
}

export const money = (n) => n.toLocaleString('ru-RU') + ' ₸';

// Timers and listeners a screen starts are stopped when the screen changes.
const leaving = new Set();
export const onLeave = (fn) => leaving.add(fn);
export function leave() {
  for (const fn of leaving) fn();
  leaving.clear();
}

// Sets a CSS custom property through the CSSOM (allowed by the page's style-src policy).
export const prop = (el, name, value) => { el.style.setProperty(name, value); return el; };

// Bottom-up letters: each character rises into place, one after another.
// Words stay unbroken; the whole text is kept as the accessible name. Child elements (icons, chips) are left as they are.
export function riseLetters(el, delay = 0) {
  if (!el || el.dataset.rise) return el;
  el.dataset.rise = '1';
  if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', el.textContent.trim());
  const texts = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
  const count = texts.reduce((n, x) => n + x.textContent.replace(/\s/g, '').length, 0);
  const step = Math.max(14, Math.min(55, 650 / Math.max(1, count)));
  let i = 0;
  for (const node of texts) {
    // One wrapper per text run, so flex headings see a single item that wraps like normal text.
    const frag = document.createElement('span');
    frag.className = 'rt';
    for (const part of node.textContent.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) { frag.append(part); continue; }
      const word = document.createElement('span');
      word.className = 'rw';
      word.setAttribute('aria-hidden', 'true');
      for (const ch of part) {
        const c = document.createElement('span');
        c.className = 'rc';
        c.textContent = ch;
        c.style.setProperty('--d', Math.round(delay + i * step) + 'ms');
        i += 1;
        word.append(c);
      }
      frag.append(word);
    }
    node.replaceWith(frag);
  }
  return el;
}

const reduce = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
export const calm = () => reduce.matches;
