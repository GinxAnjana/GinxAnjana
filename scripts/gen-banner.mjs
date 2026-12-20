import { C, MONO, SANS, rng, f, write, open, glowFilters, esc } from './lib.mjs';

const W = 1200, H = 460;
const r = rng(11);
let s = open(W, H, 'Gihan Anjana — AI & ML Engineer · Full-Stack Developer',
  'Animated hero banner with parallax ember mountains, rising embers, a rotating wireframe neural globe and a shimmering 3D title.');

s += `<defs>
${glowFilters}
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0205"/><stop offset=".6" stop-color="#190508"/><stop offset="1" stop-color="#2d0809"/></linearGradient>
<radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff5a1f" stop-opacity=".6"/><stop offset=".5" stop-color="#b3120a" stop-opacity=".25"/><stop offset="1" stop-color="#b3120a" stop-opacity="0"/></radialGradient>
<radialGradient id="nameGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff5a1f" stop-opacity=".55"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient>
<radialGradient id="orb" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ff7a3d" stop-opacity=".35"/><stop offset=".6" stop-color="#4a0d0a" stop-opacity=".35"/><stop offset="1" stop-color="#0c0205" stop-opacity=".6"/></radialGradient>
<linearGradient id="face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd08a"/><stop offset=".45" stop-color="#ff7a2f"/><stop offset="1" stop-color="#e8400c"/></linearGradient>
<linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="line" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b3120a" stop-opacity="0"/><stop offset=".5" stop-color="#ff5a1f"/><stop offset="1" stop-color="#b3120a" stop-opacity="0"/></linearGradient>
<linearGradient id="gridFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a1f" stop-opacity="0"/><stop offset="1" stop-color="#ff5a1f" stop-opacity=".9"/></linearGradient>
<clipPath id="floor"><rect x="0" y="356" width="${W}" height="${H - 356}"/></clipPath>
<mask id="titleMask" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><text x="70" y="222" font-family="${SANS}" font-weight="900" font-size="92" textLength="700" lengthAdjust="spacingAndGlyphs" fill="#fff">GIHAN ANJANA</text></mask>
</defs>
`;

// background + horizon sun
s += `<rect width="${W}" height="${H}" fill="url(#bg)"/>
<ellipse cx="520" cy="400" rx="520" ry="170" fill="url(#sun)"><animate attributeName="opacity" values=".7;1;.7" dur="6s" repeatCount="indefinite"/></ellipse>\n`;

// parallax ridges (period 1200 => seamless loop)
function ridge(base, a1, k1, p1, a2, k2, p2) {
  let d = `M0 ${H}`;
  for (let x = 0; x <= 2400; x += 24) {
    const y = base + a1 * Math.sin(2 * Math.PI * k1 * x / 1200 + p1) + a2 * Math.sin(2 * Math.PI * k2 * x / 1200 + p2);
    d += `L${x} ${f(y)}`;
  }
  return d + `L2400 ${H}Z`;
}
const layers = [
  { base: 300, a: [26, 12], k: [2, 5], p: [0.5, 1.2], fill: '#1d0608', dur: 90, op: 1 },
  { base: 335, a: [22, 10], k: [3, 7], p: [2.0, 0.3], fill: '#2a0708', dur: 55, op: 1 },
  { base: 372, a: [16, 8], k: [4, 9], p: [4.0, 2.2], fill: '#3a0a09', dur: 32, op: 1 },
];
layers.forEach((L, i) => {
  s += `<g><path d="${ridge(L.base, L.a[0], L.k[0], L.p[0], L.a[1], L.k[1], L.p[1])}" fill="${L.fill}" ${i === 2 ? 'stroke="#ff5a1f" stroke-opacity=".35" stroke-width="1.2"' : ''}/><animateTransform attributeName="transform" type="translate" from="0 0" to="-1200 0" dur="${L.dur}s" repeatCount="indefinite"/></g>\n`;
});

// perspective grid floor
s += `<g clip-path="url(#floor)"><rect x="0" y="356" width="${W}" height="${H - 356}" fill="#0c0205" opacity=".55"/>\n`;
for (let i = -14; i <= 14; i++) {
  s += `<line x1="600" y1="300" x2="${600 + i * 120}" y2="${H}" stroke="#ff5a1f" stroke-opacity=".28" stroke-width="1"/>\n`;
}
for (let k = 0; k < 6; k++) {
  s += `<rect x="0" y="356" width="${W}" height="1.6" fill="#ffb347" opacity="0"><animate attributeName="y" values="356;${H}" keyTimes="0;1" calcMode="spline" keySplines=".6 0 1 1" dur="3.6s" begin="-${(k * 0.6).toFixed(1)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.7;.7" keyTimes="0;.4;1" dur="3.6s" begin="-${(k * 0.6).toFixed(1)}s" repeatCount="indefinite"/></rect>\n`;
}
s += `</g>\n`;

// glow behind the name
s += `<ellipse cx="420" cy="205" rx="430" ry="120" fill="url(#nameGlow)"><animate attributeName="opacity" values=".45;.9;.45" dur="4.5s" repeatCount="indefinite"/><animate attributeName="rx" values="400;460;400" dur="4.5s" repeatCount="indefinite"/></ellipse>\n`;

// ---- globe -----------------------------------------------------------
const GX = 985, GY = 222, R = 148, FR = 24, PERIOD = 28.8;
s += `<g transform="translate(${GX} ${GY})"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -10;0 0" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="6s" repeatCount="indefinite"/>
<circle r="${R + 40}" fill="url(#sun)" opacity=".7"><animate attributeName="r" values="${R + 30};${R + 60};${R + 30}" dur="5s" repeatCount="indefinite"/></circle>
<g transform="rotate(-18)">
<circle r="${R}" fill="url(#orb)" stroke="#ff5a1f" stroke-opacity=".7" stroke-width="1.6" filter="url(#glow)"/>\n`;
// latitudes
for (const lat of [-60, -30, 0, 30, 60]) {
  const a = lat * Math.PI / 180, rx = R * Math.cos(a);
  s += `<ellipse cx="0" cy="${f(-R * Math.sin(a))}" rx="${f(rx)}" ry="${f(rx * 0.2)}" fill="none" stroke="#ffb347" stroke-opacity=".28" stroke-width="1"/>\n`;
}
// meridians (30° of rotation loops seamlessly because 6 meridians are 30° apart)
for (let k = 0; k < 6; k++) {
  const vals = [];
  for (let i = 0; i <= 12; i++) {
    const th = (k * 30 + i * 2.5) * Math.PI / 180;
    vals.push(f(Math.max(0.6, R * Math.abs(Math.sin(th)))));
  }
  s += `<ellipse cx="0" cy="0" rx="${vals[0]}" ry="${R}" fill="none" stroke="#ff5a1f" stroke-opacity=".45" stroke-width="1.1"><animate attributeName="rx" values="${vals.join(';')}" dur="2.4s" repeatCount="indefinite"/></ellipse>\n`;
}
// neural nodes on the sphere
const N = 18;
const nodes = [];
for (let i = 0; i < N; i++) {
  nodes.push({ lat: (r() * 2 - 1) * 72 * Math.PI / 180, lon: r() * 2 * Math.PI });
}
function pos(n, frame) {
  const lon = n.lon + frame * (2 * Math.PI / FR);
  return { x: R * Math.cos(n.lat) * Math.sin(lon), y: -R * Math.sin(n.lat), z: R * Math.cos(n.lat) * Math.cos(lon) };
}
const P = nodes.map((n) => pos(n, 0));
const edges = new Set();
nodes.forEach((_, i) => {
  const d = nodes.map((_, j) => ({ j, d: j === i ? 1e9 : Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y, P[i].z - P[j].z) }))
    .sort((a, b) => a.d - b.d).slice(0, 2);
  d.forEach(({ j }) => edges.add(i < j ? `${i}-${j}` : `${j}-${i}`));
});
const mapOp = (z, lo, hi) => f(lo + (hi - lo) * (z / R + 1) / 2);
[...edges].forEach((e) => {
  const [a, b] = e.split('-').map(Number);
  const dv = [], ov = [];
  for (let fr = 0; fr <= FR; fr++) {
    const p = pos(nodes[a], fr), q = pos(nodes[b], fr);
    dv.push(`M${f(p.x)} ${f(p.y)}L${f(q.x)} ${f(q.y)}`);
    ov.push(mapOp((p.z + q.z) / 2, 0.03, 0.75));
  }
  s += `<path d="${dv[0]}" stroke="#ffb347" stroke-width="1.1" fill="none"><animate attributeName="d" values="${dv.join(';')}" dur="${PERIOD}s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values="${ov.join(';')}" dur="${PERIOD}s" repeatCount="indefinite"/></path>\n`;
});
nodes.forEach((n, i) => {
  const tv = [], ov = [];
  for (let fr = 0; fr <= FR; fr++) {
    const p = pos(n, fr);
    tv.push(`${f(p.x)} ${f(p.y)}`);
    ov.push(mapOp(p.z, 0.12, 1));
  }
  const col = i % 3 === 0 ? '#ffb347' : '#ff5a1f';
  s += `<circle r="${i % 4 === 0 ? 4.2 : 3}" fill="${col}" filter="url(#glow)"><animateTransform attributeName="transform" type="translate" values="${tv.join(';')}" dur="${PERIOD}s" repeatCount="indefinite"/><animate attributeName="opacity" values="${ov.join(';')}" dur="${PERIOD}s" repeatCount="indefinite"/></circle>\n`;
});
s += `</g>\n`;
// orbit rings with satellites
[[R + 38, 0.26, 24, 9], [R + 62, 0.2, -38, 14]].forEach(([rx, k, rot, dur], i) => {
  const ry = rx * k;
  const path = `M${-rx} 0A${rx} ${f(ry)} 0 1 1 ${rx} 0A${rx} ${f(ry)} 0 1 1 ${-rx} 0Z`;
  s += `<g transform="rotate(${rot})"><path d="${path}" fill="none" stroke="${i ? '#ff5a1f' : '#ffb347'}" stroke-opacity=".4" stroke-dasharray="3 7"/>
<circle r="${i ? 3.5 : 4.5}" fill="${i ? '#ff5a1f' : '#fff1c9'}" filter="url(#glow)"><animateMotion dur="${dur}s" repeatCount="indefinite" path="${path}"/></circle></g>\n`;
});
s += `</g></g>\n`;

// ---- embers ----------------------------------------------------------
s += `<g filter="url(#glow)">\n`;
for (let i = 0; i < 38; i++) {
  const x = f(20 + r() * 1160), rad = f(0.9 + r() * 2.4), dur = f(5 + r() * 7), sw = f(10 + r() * 30);
  const col = ['#ff5a1f', '#ffb347', '#fff1c9', '#ff7a3d'][Math.floor(r() * 4)];
  const begin = f(-r() * dur);
  s += `<circle cx="${x}" cy="${H + 10}" r="${rad}" fill="${col}" opacity="0"><animate attributeName="cy" from="${H + 10}" to="-20" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x};${f(+x + sw)};${f(x - sw)};${x}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;.8;0" keyTimes="0;.15;.7;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/></circle>\n`;
}
s += `</g>\n`;

// ---- title block -----------------------------------------------------
s += `<text x="72" y="150" font-family="${MONO}" font-size="19" font-weight="600" letter-spacing="5" fill="#ffb347">&lt;/&gt; HELLO, WORLD — I'M<tspan fill="#ff5a1f">_<animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.5;.5;1" dur="1s" repeatCount="indefinite"/></tspan></text>\n`;
// extruded depth
for (let i = 10; i >= 1; i--) {
  const t = (10 - i) / 9;
  const c = (a, b) => Math.round(a + (b - a) * t);
  s += `<text x="${f(70 + i * 0.7)}" y="${f(222 + i * 0.9)}" font-family="${SANS}" font-weight="900" font-size="92" textLength="700" lengthAdjust="spacingAndGlyphs" fill="rgb(${c(42, 150)},${c(8, 32)},${c(5, 8)})">GIHAN ANJANA</text>\n`;
}
s += `<text x="70" y="244" font-family="${SANS}" font-weight="900" font-size="92" textLength="700" lengthAdjust="spacingAndGlyphs" fill="#000" opacity=".6" filter="url(#blur16)">GIHAN ANJANA</text>
<text x="70" y="222" font-family="${SANS}" font-weight="900" font-size="92" textLength="700" lengthAdjust="spacingAndGlyphs" fill="url(#face)" filter="url(#glow)">GIHAN ANJANA</text>
<g mask="url(#titleMask)"><rect x="-260" y="120" width="260" height="120" fill="url(#sh)" transform="skewX(-20)"><animate attributeName="x" values="-260;1000;1000" keyTimes="0;.45;1" dur="5s" repeatCount="indefinite"/></rect></g>
<text x="72" y="268" font-family="${SANS}" font-weight="700" font-size="26" letter-spacing="1.5" textLength="696" lengthAdjust="spacing" fill="#ffe3cc">AI &amp; ML ENGINEER  ·  FULL-STACK DEVELOPER</text>
<rect x="72" y="282" width="696" height="2.5" fill="url(#line)" opacity=".9"/>
<rect x="72" y="281" width="120" height="4.5" rx="2" fill="#fff1c9" filter="url(#glow)" opacity=".9"><animate attributeName="x" values="72;648;72" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="4.5s" repeatCount="indefinite"/></rect>
<text x="72" y="316" font-family="${MONO}" font-size="17" fill="#ffb347" letter-spacing=".5">KANDY, SRI LANKA  ·  GMT +5:30  ·  OPEN TO GLOBAL REMOTE</text>\n`;
// chips
let cx = 72;
['Deep Learning', 'NLP', 'Computer Vision', 'GenAI & RAG'].forEach((t, i) => {
  const w = Math.round(t.length * 9.6 + 34);
  s += `<g><rect x="${cx}" y="342" width="${w}" height="34" rx="17" fill="#ff5a1f" fill-opacity=".14" stroke="#ff5a1f" stroke-opacity=".7"/><circle cx="${cx + 16}" cy="359" r="3.5" fill="#ffb347"><animate attributeName="opacity" values="1;.25;1" dur="${2 + i * 0.4}s" repeatCount="indefinite"/></circle><text x="${cx + 28}" y="364" font-family="${SANS}" font-size="16" font-weight="600" fill="#ffe3cc">${esc(t)}</text><animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur="${3 + i * 0.5}s" repeatCount="indefinite"/></g>\n`;
  cx += w + 12;
});

// bottom pulse line
s += `<rect x="0" y="${H - 3}" width="${W}" height="3" fill="url(#line)"/><rect y="${H - 4}" width="260" height="5" fill="url(#sh)" filter="url(#glow)"><animate attributeName="x" from="-260" to="${W}" dur="4s" repeatCount="indefinite"/></rect>
</svg>`;
write('banner.svg', s);
