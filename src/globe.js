// Dotted WebGL globe (cobe, MIT, vendored in /vendor/cobe). It opens the splash, then
// stays behind the page and keeps turning. Markers sit on Almaty, Astana and Shymkent.
import createGlobe from '../vendor/cobe/cobe.js?v=22';

const rad = (d) => (d * Math.PI) / 180;
// Same mapping as cobe's own examples: faces the given longitude to the viewer.
const facing = (long) => Math.PI - (rad(long) - Math.PI / 2);

export function startGlobe() {
  const canvas = document.getElementById('globe');
  if (!canvas) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  let size = 0;
  let phi = facing(70);
  let globe = null;

  const measure = () => {
    size = Math.round(canvas.getBoundingClientRect().width * dpr) || Math.round(560 * dpr);
    return size;
  };

  try {
    globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: measure(),
      height: size,
      phi,
      theta: 0.28,
      dark: 1,
      diffuse: 1.6,
      mapSamples: 16000,
      mapBrightness: 5,
      mapBaseBrightness: 0.04,
      baseColor: [0.2, 0.2, 0.24],
      markerColor: [0.78, 1, 0.24],
      glowColor: [0.22, 0.3, 0.1],
      markers: [
        { location: [43.24, 76.89], size: 0.07 },
        { location: [51.17, 71.45], size: 0.05 },
        { location: [42.34, 69.59], size: 0.04 },
      ],
    });
  } catch {
    canvas.remove(); // no WebGL: the page simply has no globe
    return;
  }

  addEventListener('resize', () => globe.update({ width: measure(), height: size }));

  if (reduce) return;
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(64, now - last);
    last = now;
    if (!document.hidden) {
      phi += dt * 0.00008;
      globe.update({ phi });
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
