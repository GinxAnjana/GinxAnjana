import fs from 'fs';

export const C = {
  o: '#ff5a1f', g: '#ffb347', r: '#b3120a', bg: '#0c0205',
  txt: '#fff1e6', mut: '#c9a595', card: '#150507',
};
export const MONO = "'Fira Code', 'JetBrains Mono', Consolas, 'Courier New', monospace";
export const SANS = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export const f = (n) => +Number(n).toFixed(1);

export function write(name, svg) {
  fs.mkdirSync('profile/assets', { recursive: true });
  fs.writeFileSync('profile/assets/' + name, svg);
  console.log(name.padEnd(22), (svg.length / 1024).toFixed(1) + ' KB');
}

export const open = (w, h, title, desc) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">\n<title id="t">${esc(title)}</title>\n<desc id="d">${esc(desc)}</desc>\n`;

export const glowFilters = `<filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="glowL" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="blur8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="blur16" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter>`;

/** discrete "slot" animation: element visible only during slot i of n */
export function slotOpacity(i, n, dur, begin = 0) {
  const a = i / n, b = (i + 1) / n;
  return `<animate attributeName="opacity" calcMode="discrete" values="0;1;0;0" keyTimes="0;${f4(a)};${f4(b)};1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>`;
}
export const f4 = (n) => +Number(n).toFixed(4);
