import { MONO, SANS, f, f4, write, open, glowFilters, esc } from './lib.mjs';

const W = 1200, H = 480;
const TRACK = 'M200 400C110 400 70 345 100 295L180 205C205 168 190 125 240 105C290 85 340 125 385 112L560 90C640 76 700 115 690 172C680 228 600 222 590 268C580 312 650 304 665 348C675 388 630 410 580 405Z';
const LAP = 8; // seconds per lap, matches telemetry ticks
const speeds = [248, 281, 302, 318, 326, 314, 229, 142, 98, 126, 187, 246, 291, 317, 322, 305];
const gear = (v) => (v > 290 ? 8 : v > 240 ? 7 : v > 200 ? 6 : v > 160 ? 5 : v > 130 ? 4 : v > 100 ? 3 : 2);
const thr = speeds.map((v, i) => (v > 300 ? 100 : v > 240 ? 88 : v > 180 ? 60 : v > 120 ? 35 : 12));
const brk = speeds.map((v, i) => (speeds[(i + 1) % 16] < v - 60 ? 80 : speeds[(i + 1) % 16] < v - 20 ? 35 : 0));
const n = speeds.length;

const slot = (i, N, dur) => {
  const a = i / N, b = (i + 1) / N;
  return `<animate attributeName="opacity" calcMode="discrete" values="0;1;0;0" keyTimes="0;${f4(a)};${f4(b)};1" dur="${dur}s" repeatCount="indefinite"/>`;
};
const discrete = (attr, vals, dur) =>
  `<animate attributeName="${attr}" calcMode="discrete" values="${vals.join(';')}" keyTimes="${vals.map((_, i) => f4(i / vals.length)).join(';')}" dur="${dur}s" repeatCount="indefinite"/>`;

let s = open(W, H, 'Currently building — F1 race outcome predictor', 'Animated race track with a car looping around the circuit and a ticking telemetry panel: speed, gear, lap, throttle and brake, plus animated feature-attribution bars for an explainable ML model predicting Formula One race outcomes in a Streamlit dashboard.');
s += `<defs>${glowFilters}
<linearGradient id="bgp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d0709"/><stop offset="1" stop-color="#0c0205"/></linearGradient>
<linearGradient id="fill" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b3120a"/><stop offset=".6" stop-color="#ff5a1f"/><stop offset="1" stop-color="#ffb347"/></linearGradient>
<linearGradient id="face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c9"/><stop offset="1" stop-color="#ffb347"/></linearGradient>
<pattern id="chk" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff"/><rect x="4" y="4" width="4" height="4" fill="#fff"/><rect x="4" width="4" height="4" fill="#111"/><rect y="4" width="4" height="4" fill="#111"/></pattern>
<pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#ff5a1f" stroke-opacity=".08"/></pattern>
<path id="trk" d="${TRACK}"/>
</defs>
<rect width="${W}" height="${H}" rx="22" fill="url(#bgp)"/><rect width="${W}" height="${H}" rx="22" fill="url(#grid)"/>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="21" fill="none" stroke="#ff5a1f" stroke-opacity=".4" stroke-width="2"/>
<g><circle cx="44" cy="40" r="6" fill="#ff2b2b" filter="url(#glow)"><animate attributeName="opacity" values="1;.2;1" dur="1.2s" repeatCount="indefinite"/></circle>
<text x="62" y="46" font-family="${MONO}" font-weight="700" font-size="16" letter-spacing="3" fill="#ffb347">LIVE · F1 RACE OUTCOME PREDICTOR</text></g>
<text x="400" y="248" text-anchor="middle" font-family="${SANS}" font-weight="900" font-size="30" letter-spacing="6" fill="#ff5a1f" opacity=".22">EXPLAINABLE</text>
<text x="400" y="280" text-anchor="middle" font-family="${SANS}" font-weight="900" font-size="30" letter-spacing="6" fill="#ff5a1f" opacity=".22">GRAND PRIX</text>
<text x="400" y="306" text-anchor="middle" font-family="${MONO}" font-size="14" letter-spacing="3" fill="#c9a595" opacity=".8">STREAMLIT DASHBOARD</text>
<use href="#trk" fill="none" stroke="#ff5a1f" stroke-width="38" stroke-linejoin="round" opacity=".18" filter="url(#blur8)"/>
<use href="#trk" fill="none" stroke="#ff5a1f" stroke-width="34" stroke-linejoin="round" opacity=".55"/>
<use href="#trk" fill="none" stroke="#2a1214" stroke-width="28" stroke-linejoin="round"/>
<use href="#trk" fill="none" stroke="#ffb347" stroke-width="1.6" stroke-dasharray="9 11" opacity=".75"><animate attributeName="stroke-dashoffset" from="0" to="-20" dur="0.9s" repeatCount="indefinite"/></use>
<rect x="386" y="388" width="8" height="30" fill="url(#chk)"/>
<g font-family="${MONO}" font-size="13" font-weight="700" fill="#ffd9a0"><text x="360" y="438">START / FINISH</text><text x="138" y="160" transform="rotate(-48 138 160)">S1</text><text x="640" y="62">S2 · DRS</text><text x="700" y="372">S3</text></g>
<path d="M430 75l12 6-12 6" fill="none" stroke="#3ddc84" stroke-width="2.5" stroke-linecap="round"><animate attributeName="opacity" values="0;1;0" dur="1.2s" repeatCount="indefinite"/></path>\n`;
// trail
[0.5, 0.4, 0.3, 0.2, 0.1].forEach((o, i) => {
  s += `<circle r="${5 - i * 0.6}" fill="#ff5a1f" opacity="${o}" filter="url(#glow)"><animateMotion dur="${LAP}s" begin="-${((i + 1) * 0.09).toFixed(2)}s" repeatCount="indefinite" path="${TRACK}"/></circle>\n`;
});
s += `<g filter="url(#glow)"><animateMotion dur="${LAP}s" repeatCount="indefinite" rotate="auto" path="${TRACK}"/>
<g transform="scale(1.25)"><rect x="-12" y="-8" width="6" height="3.5" rx="1" fill="#111"/><rect x="-12" y="4.5" width="6" height="3.5" rx="1" fill="#111"/><rect x="5" y="-8" width="6" height="3.5" rx="1" fill="#111"/><rect x="5" y="4.5" width="6" height="3.5" rx="1" fill="#111"/>
<path d="M-15 -6v12M-15 0" stroke="#ffb347" stroke-width="3"/><path d="M-12 0L-6 -3.2L6 -2.2L15 -0.8L15 0.8L6 2.2L-6 3.2Z" fill="#ff5a1f" stroke="#fff1c9" stroke-width=".8"/><circle cx="-1" cy="0" r="2" fill="#0c0205"/></g></g>\n`;

// ---- telemetry panel ----
const PX = 760, PW = 410;
s += `<rect x="${PX - 16}" y="70" width="${PW + 32}" height="${H - 100}" rx="18" fill="#000" fill-opacity=".35" stroke="#ff5a1f" stroke-opacity=".35"/>
<text x="${PX}" y="100" font-family="${MONO}" font-size="13" letter-spacing="4" fill="#c9a595">TELEMETRY</text>
<text x="${PX + PW}" y="100" text-anchor="end" font-family="${MONO}" font-size="13" letter-spacing="2" fill="#3ddc84">● SYNCED</text>
<text x="${PX}" y="190" font-family="${MONO}" font-weight="700" font-size="14" fill="#c9a595">SPEED</text>
<text x="${PX + 62}" y="190" font-family="${MONO}" font-size="14" fill="#ffb347">KM/H</text>\n`;
speeds.forEach((v, i) => {
  s += `<text x="${PX + 142}" y="178" text-anchor="end" font-family="${MONO}" font-weight="700" font-size="72" fill="url(#face)" opacity="0" transform="translate(0 0)" dy="0">${v}${slot(i, n, LAP)}</text>\n`;
});
// big number sits above label: shift using transform for layout
s = s.replace(new RegExp(`<text x="${PX + 142}" y="178"`, 'g'), `<text x="${PX + 142}" y="162"`);
s += `<text x="${PX + 215}" y="128" font-family="${MONO}" font-weight="700" font-size="14" fill="#c9a595">GEAR</text>\n`;
speeds.forEach((v, i) => {
  s += `<text x="${PX + 215}" y="178" font-family="${MONO}" font-weight="700" font-size="52" fill="#ff5a1f" opacity="0">${gear(v)}${slot(i, n, LAP)}</text>\n`;
});
const laps = [41, 42, 43, 44, 45];
s += `<text x="${PX + 300}" y="128" font-family="${MONO}" font-weight="700" font-size="14" fill="#c9a595">LAP</text>\n`;
laps.forEach((l, i) => {
  s += `<text x="${PX + 300}" y="178" font-family="${MONO}" font-weight="700" font-size="48" fill="#ffb347" opacity="0">${l}<tspan font-size="18" fill="#c9a595">/58</tspan>${slot(i, laps.length, LAP * laps.length)}</text>\n`;
});
// throttle / brake
const bar = (y, label, vals, grad) => `<text x="${PX}" y="${y}" font-family="${MONO}" font-size="12" letter-spacing="2" fill="#c9a595">${label}</text>
<rect x="${PX + 90}" y="${y - 11}" width="${PW - 90}" height="12" rx="6" fill="#2a0d0c"/>
<rect x="${PX + 90}" y="${y - 11}" width="0" height="12" rx="6" fill="${grad}" filter="url(#glow)">${discrete('width', vals.map((v) => f((PW - 90) * v / 100)), LAP)}</rect>\n`;
s += bar(212, 'THROTTLE', thr, '#3ddc84') + bar(236, 'BRAKE', brk, '#ff2b2b');
// SHAP-like bars
s += `<rect x="${PX}" y="256" width="${PW}" height="1" fill="#ff5a1f" opacity=".35"/>
<text x="${PX}" y="282" font-family="${MONO}" font-size="13" letter-spacing="3" fill="#ffb347">WHY THE MODEL PICKS P1</text>\n`;
const feats = [['Qualifying position', 0.92], ['Tyre strategy', 0.66], ['Pit-stop pace', 0.48], ['Track temperature', 0.27], ['Driver form', 0.4]];
feats.forEach(([name, v], i) => {
  const y = 312 + i * 28, bw = PW - 150, w = f(bw * v);
  s += `<text x="${PX}" y="${y}" font-family="${SANS}" font-size="13.5" font-weight="600" fill="#ffe8d6">${esc(name)}</text>
<rect x="${PX + 150}" y="${y - 11}" width="${bw}" height="11" rx="5.5" fill="#2a0d0c"/>
<rect x="${PX + 150}" y="${y - 11}" width="0" height="11" rx="5.5" fill="url(#fill)" filter="url(#glow)"><animate attributeName="width" values="0;${w};${f(w * 0.88)};${w};0" keyTimes="0;.2;.55;.85;1" calcMode="spline" keySplines=".2 .7 .2 1;.4 0 .6 1;.4 0 .6 1;.6 0 .4 1" dur="8s" begin="${(i * 0.2).toFixed(1)}s" repeatCount="indefinite"/></rect>\n`;
});
s += `</svg>`;
write('f1-track.svg', s);
