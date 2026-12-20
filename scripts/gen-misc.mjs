import { C, MONO, SANS, rng, f, f4, write, open, glowFilters, esc, slotOpacity } from './lib.mjs';

const shared = `<linearGradient id="line" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b3120a" stop-opacity="0"/><stop offset=".5" stop-color="#ff5a1f"/><stop offset="1" stop-color="#b3120a" stop-opacity="0"/></linearGradient>
<linearGradient id="pulse" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb347" stop-opacity="0"/><stop offset=".8" stop-color="#ffb347"/><stop offset="1" stop-color="#fff1c9"/></linearGradient>
<linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd08a"/><stop offset=".5" stop-color="#ff6a28"/><stop offset="1" stop-color="#e8400c"/></linearGradient>`;

/* ============================== DIVIDER ============================== */
(function divider() {
  const W = 1200, H = 44;
  let s = open(W, H, 'Section divider', 'Glowing ember line with a travelling light pulse.');
  s += `<defs>${glowFilters}${shared}</defs>
<rect width="${W}" height="${H}" rx="10" fill="#0c0205"/>
<rect x="40" y="21" width="${W - 80}" height="2" fill="url(#line)"/>
<rect x="40" y="19" width="${W - 80}" height="6" fill="url(#line)" opacity=".5" filter="url(#blur8)"/>
<g filter="url(#glow)"><rect y="20.5" width="260" height="3" rx="1.5" fill="url(#pulse)"><animate attributeName="x" from="-260" to="${W}" dur="3.6s" repeatCount="indefinite"/></rect>
<circle cy="22" r="3.5" fill="#fff1c9"><animate attributeName="cx" from="0" to="${W + 260}" dur="3.6s" repeatCount="indefinite"/></circle></g>
<g filter="url(#glow)"><rect y="21" width="140" height="2" rx="1" fill="url(#pulse)" transform="translate(${W} 0) scale(-1 1)" opacity=".7"><animate attributeName="x" from="-140" to="${W}" dur="5.2s" begin="-1.5s" repeatCount="indefinite"/></rect></g>
<g transform="translate(600 22)" filter="url(#glow)"><g><polygon points="0,-9 9,0 0,9 -9,0" fill="#0c0205" stroke="#ffb347" stroke-width="2"/><polygon points="0,-4 4,0 0,4 -4,0" fill="#ff5a1f"/><animateTransform attributeName="transform" type="scale" values="1;1.35;1" dur="2.4s" repeatCount="indefinite"/></g></g>
</svg>`;
  write('divider.svg', s);
})();

/* ============================== SECTION TITLES ============================== */
(function titles() {
  const list = [
    ['title-about', '01', 'ABOUT ME'], ['title-stack', '02', 'TECH STACK'], ['title-building', '03', 'CURRENTLY BUILDING'],
    ['title-services', '04', 'SERVICES'], ['title-stats', '05', 'GITHUB STATS'], ['title-snake', '06', 'CONTRIBUTION SNAKE'], ['title-connect', '07', "LET'S CONNECT"],
  ];
  list.forEach(([file, num, text]) => {
    const W = 1200, H = 120, tl = text.length * 34 + 20;
    const lab = esc(text);
    let s = open(W, H, text, `Animated section heading: ${text}`);
    s += `<defs>${glowFilters}${shared}
<radialGradient id="rg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff5a1f" stop-opacity=".4"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient>
<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><text x="600" y="78" text-anchor="middle" font-family="${SANS}" font-weight="900" font-size="46" letter-spacing="5" textLength="${tl}" lengthAdjust="spacingAndGlyphs" fill="#fff">${lab}</text></mask>
</defs>
<rect width="${W}" height="${H}" rx="16" fill="#0c0205"/>
<ellipse cx="600" cy="60" rx="420" ry="55" fill="url(#rg)"><animate attributeName="opacity" values=".5;1;.5" dur="4s" repeatCount="indefinite"/></ellipse>
<text x="600" y="30" text-anchor="middle" font-family="${MONO}" font-size="16" letter-spacing="6" fill="#ffb347">// ${num}<tspan fill="#ff5a1f">_<animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.5;.5;1" dur="1s" repeatCount="indefinite"/></tspan></text>
<text x="602" y="82" text-anchor="middle" font-family="${SANS}" font-weight="900" font-size="46" letter-spacing="5" textLength="${tl}" lengthAdjust="spacingAndGlyphs" fill="#6b0f08">${lab}</text>
<text x="600" y="78" text-anchor="middle" font-family="${SANS}" font-weight="900" font-size="46" letter-spacing="5" textLength="${tl}" lengthAdjust="spacingAndGlyphs" fill="url(#face)" filter="url(#glow)">${lab}</text>
<g mask="url(#m)"><rect x="-200" y="30" width="200" height="70" fill="url(#sh)" transform="skewX(-20)"><animate attributeName="x" values="-200;1300;1300" keyTimes="0;.5;1" dur="5.5s" repeatCount="indefinite"/></rect></g>
<rect x="150" y="104" width="${W - 300}" height="2" fill="url(#line)"/>
<g filter="url(#glow)"><rect y="103" width="200" height="4" rx="2" fill="url(#pulse)"><animate attributeName="x" from="100" to="${W - 100}" dur="3.2s" repeatCount="indefinite"/></rect></g>
</svg>`;
    write(file + '.svg', s);
  });
})();

/* ============================== CTA ============================== */
(function cta() {
  const W = 1200, H = 250;
  const r = rng(5);
  let s = open(W, H, 'Explore my work — button', 'Animated call-to-action button linking to the projects section of the portfolio website.');
  s += `<defs>${glowFilters}${shared}
<linearGradient id="btn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b3120a"/><stop offset=".45" stop-color="#ff5a1f"/><stop offset="1" stop-color="#ffb347"/></linearGradient>
<linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="pill"><rect x="230" y="80" width="740" height="96" rx="48"/></clipPath>
<radialGradient id="bgg" cx="50%" cy="55%" r="60%"><stop offset="0" stop-color="#2d0809"/><stop offset="1" stop-color="#0c0205"/></radialGradient>
</defs>
<rect width="${W}" height="${H}" rx="22" fill="url(#bgg)"/>
<text x="600" y="48" text-anchor="middle" font-family="${MONO}" font-size="16" letter-spacing="5" fill="#c9a595">PROJECTS  ·  CASE STUDIES  ·  LIVE DEMOS</text>
<rect x="230" y="80" width="740" height="96" rx="48" fill="#ff5a1f" filter="url(#blur16)"><animate attributeName="opacity" values=".25;.7;.25" dur="2.8s" repeatCount="indefinite"/></rect>
<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="3.4s" repeatCount="indefinite"/>
<rect x="230" y="80" width="740" height="96" rx="48" fill="url(#btn)"/>
<g clip-path="url(#pill)"><rect x="230" y="80" width="740" height="48" fill="url(#gloss)"/><rect x="-200" y="70" width="180" height="120" fill="url(#sh)" opacity=".7" transform="skewX(-22)"><animate attributeName="x" values="150;1150;1150" keyTimes="0;.5;1" dur="3.4s" repeatCount="indefinite"/></rect></g>
<rect x="222" y="72" width="756" height="112" rx="56" fill="none" stroke="#ffb347" stroke-width="2" stroke-dasharray="14 12" opacity=".8"><animate attributeName="stroke-dashoffset" from="0" to="-52" dur="1.6s" repeatCount="indefinite"/></rect>
<text x="545" y="144" text-anchor="middle" font-family="${SANS}" font-weight="900" font-size="46" letter-spacing="4" textLength="480" lengthAdjust="spacingAndGlyphs" fill="#0c0205">EXPLORE MY WORK</text>
<g transform="translate(850 128)" fill="none" stroke="#0c0205" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M0 0h52M34 -18l18 18-18 18"><animateTransform attributeName="transform" type="translate" values="0 0;14 0;0 0" keyTimes="0;.5;1" calcMode="spline" keySplines=".4 0 .2 1;.4 0 .2 1" dur="1.6s" repeatCount="indefinite"/></path></g>
</g>
<text x="600" y="218" text-anchor="middle" font-family="${MONO}" font-size="18" fill="#ffb347">gihananjanaw.web.app/#projects<tspan fill="#ff5a1f">_<animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.5;.5;1" dur="1s" repeatCount="indefinite"/></tspan></text>
<g filter="url(#glow)">\n`;
  for (let i = 0; i < 14; i++) {
    const x = f(60 + r() * 1080), d = f(4 + r() * 4), col = r() > 0.5 ? '#ffb347' : '#ff5a1f';
    s += `<circle cx="${x}" cy="${H + 6}" r="${f(1 + r() * 1.8)}" fill="${col}" opacity="0"><animate attributeName="cy" from="${H + 6}" to="-6" dur="${d}s" begin="-${f(r() * d)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="${d}s" begin="-${f(r() * d)}s" repeatCount="indefinite"/></circle>\n`;
  }
  s += `</g></svg>`;
  write('cta-explore.svg', s);
})();

/* ============================== AVAILABLE BADGE ============================== */
(function avail() {
  const W = 460, H = 70;
  let s = open(W, H, 'Available for hire', 'Pulsing green status badge: available for hire, global remote and freelance.');
  s += `<defs>${glowFilters}<linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3ddc84"/><stop offset="1" stop-color="#ffb347"/></linearGradient></defs>
<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="31" fill="#3ddc84" opacity=".2" filter="url(#blur8)"><animate attributeName="opacity" values=".1;.4;.1" dur="2.2s" repeatCount="indefinite"/></rect>
<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="31" fill="#0c0205" stroke="url(#bd)" stroke-width="2"/>
<g transform="translate(46 35)"><circle r="8" fill="#3ddc84" opacity=".5"><animate attributeName="r" values="8;22;8" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0;.6" dur="2s" repeatCount="indefinite"/></circle><circle r="8" fill="#3ddc84" filter="url(#glow)"><animate attributeName="opacity" values="1;.65;1" dur="2s" repeatCount="indefinite"/></circle></g>
<text x="80" y="33" font-family="${SANS}" font-weight="800" font-size="21" letter-spacing="2.5" fill="#eafff3">AVAILABLE FOR HIRE</text>
<text x="80" y="53" font-family="${MONO}" font-size="13" fill="#ffb347">freelance · full-time · global remote</text>
</svg>`;
  write('available.svg', s);
})();

/* ============================== MISSION ============================== */
(function mission() {
  const W = 1200, H = 120;
  const quotes = [
    'Turning data into decisions — and models into products.',
    'Building intelligent systems people can actually trust.',
    'Explainable AI over black boxes. Always.',
    'From notebook to production — end to end.',
  ];
  const D = 20, n = quotes.length;
  let s = open(W, H, 'Mission', 'Rotating mission line: ' + quotes.join(' / '));
  s += `<defs>${glowFilters}${shared}</defs>
<rect width="${W}" height="${H}" rx="16" fill="#0c0205"/><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="15" fill="none" stroke="#ff5a1f" stroke-opacity=".3"/>
<text x="46" y="82" font-family="${SANS}" font-weight="900" font-size="90" fill="#ff5a1f" opacity=".45">“</text>
<text x="${W - 46}" y="96" text-anchor="end" font-family="${SANS}" font-weight="900" font-size="90" fill="#ff5a1f" opacity=".25">”</text>
<text x="600" y="30" text-anchor="middle" font-family="${MONO}" font-size="13" letter-spacing="6" fill="#ffb347">MISSION</text>\n`;
  quotes.forEach((q, i) => {
    const a = i / n, b = (i + 1) / n, fd = 0.025;
    const kt = [0, a, a + fd, b - fd, b, 1].map(f4);
    // keep monotonic
    for (let k = 1; k < kt.length; k++) kt[k] = Math.max(kt[k], kt[k - 1]);
    s += `<text x="600" y="72" text-anchor="middle" font-family="${SANS}" font-weight="700" font-size="32" fill="#fff1e6" opacity="0" filter="url(#glow)">${esc(q)}<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="${kt.join(';')}" dur="${D}s" repeatCount="indefinite"/></text>\n`;
  });
  quotes.forEach((_, i) => {
    const x = 600 + (i - (n - 1) / 2) * 22;
    s += `<circle cx="${x}" cy="102" r="4" fill="#ff5a1f" opacity=".25"/><circle cx="${x}" cy="102" r="4" fill="#ffb347" filter="url(#glow)" opacity="0">${slotOpacity(i, n, D).replace('attributeName="opacity" calcMode="discrete"', 'attributeName="opacity" calcMode="discrete"')}</circle>\n`;
  });
  s += `</svg>`;
  write('mission.svg', s);
})();

/* ============================== SOCIAL GLOW ============================== */
(function social() {
  const W = 1200, H = 150;
  const r = rng(9);
  let s = open(W, H, "Let's build something intelligent", 'Animated glow banner above the social links.');
  s += `<defs>${glowFilters}${shared}
<radialGradient id="beam" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff5a1f" stop-opacity=".9"/><stop offset=".6" stop-color="#b3120a" stop-opacity=".35"/><stop offset="1" stop-color="#b3120a" stop-opacity="0"/></radialGradient>
<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><text x="600" y="72" text-anchor="middle" font-family="${SANS}" font-weight="900" font-size="38" letter-spacing="3" textLength="800" lengthAdjust="spacingAndGlyphs" fill="#fff">LET'S BUILD SOMETHING INTELLIGENT</text></mask></defs>
<rect width="${W}" height="${H}" rx="16" fill="#0c0205"/>
<ellipse cx="600" cy="140" rx="560" ry="40" fill="url(#beam)"><animate attributeName="opacity" values=".6;1;.6" dur="3s" repeatCount="indefinite"/><animate attributeName="rx" values="500;580;500" dur="3s" repeatCount="indefinite"/></ellipse>
<text x="600" y="34" text-anchor="middle" font-family="${MONO}" font-size="15" letter-spacing="6" fill="#ffb347">OPEN TO GLOBAL REMOTE  ·  KANDY, SRI LANKA  ·  GMT +5:30</text>
<text x="600" y="72" text-anchor="middle" font-family="${SANS}" font-weight="900" font-size="38" letter-spacing="3" textLength="800" lengthAdjust="spacingAndGlyphs" fill="url(#face)" filter="url(#glow)">LET'S BUILD SOMETHING INTELLIGENT</text>
<g mask="url(#m)"><rect x="-200" y="30" width="200" height="60" fill="url(#sh)" transform="skewX(-20)"><animate attributeName="x" values="-200;1300;1300" keyTimes="0;.5;1" dur="5s" repeatCount="indefinite"/></rect></g>
<rect x="100" y="132" width="${W - 200}" height="3" fill="url(#line)"/>
<g filter="url(#glow)"><rect y="131" width="240" height="5" rx="2.5" fill="url(#pulse)"><animate attributeName="x" from="-240" to="${W}" dur="3.2s" repeatCount="indefinite"/></rect></g>
<g filter="url(#glow)">\n`;
  for (let i = 0; i < 18; i++) {
    const x = f(60 + r() * 1080), d = f(3 + r() * 3);
    s += `<circle cx="${x}" cy="140" r="${f(1 + r() * 1.5)}" fill="${r() > 0.5 ? '#ffb347' : '#ff5a1f'}" opacity="0"><animate attributeName="cy" from="140" to="60" dur="${d}s" begin="-${f(r() * d)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="${d}s" begin="-${f(r() * d)}s" repeatCount="indefinite"/></circle>\n`;
  }
  s += `</g></svg>`;
  write('social-glow.svg', s);
})();

/* ============================== FOOTER ============================== */
(function footer() {
  const W = 1200, H = 300;
  const r = rng(21);
  const wave = (base, amp, per, ph, h = H) => {
    let d = `M0 ${h}`;
    for (let x = 0; x <= 2400; x += 20) d += `L${x} ${f(base + amp * Math.sin(2 * Math.PI * x / per + ph))}`;
    return d + `L2400 ${h}Z`;
  };
  let s = open(W, H, 'Footer — thanks for visiting', 'Animated gradient waves closing the profile. Thanks for stopping by. Built in Kandy, Sri Lanka.');
  s += `<defs>${glowFilters}${shared}
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0205"/><stop offset="1" stop-color="#3a0a09"/></linearGradient>
<linearGradient id="w1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b3120a"/><stop offset=".5" stop-color="#ff5a1f"/><stop offset="1" stop-color="#ffb347"/></linearGradient>
<linearGradient id="w2" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#ffb347"/><stop offset=".5" stop-color="#ff5a1f"/><stop offset="1" stop-color="#b3120a"/></linearGradient>
<linearGradient id="w3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a1f"/><stop offset="1" stop-color="#6b0f08"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" rx="22" fill="url(#bg)"/>
<text x="600" y="78" text-anchor="middle" font-family="${MONO}" font-size="16" letter-spacing="7" fill="#ffb347">THANKS FOR STOPPING BY</text>
<text x="600" y="128" text-anchor="middle" font-family="${SANS}" font-weight="900" font-size="46" letter-spacing="3" fill="url(#face)" filter="url(#glow)" textLength="780" lengthAdjust="spacingAndGlyphs">LET'S BUILD THE FUTURE</text>
<text x="600" y="162" text-anchor="middle" font-family="${MONO}" font-size="15" fill="#c9a595">Gihan Anjana · AI &amp; ML Engineer · Full-Stack Developer · Kandy, Sri Lanka</text>
<g filter="url(#glow)">\n`;
  for (let i = 0; i < 16; i++) {
    const x = f(30 + r() * 1140), d = f(4 + r() * 4);
    s += `<circle cx="${x}" cy="${H}" r="${f(1 + r() * 2)}" fill="${r() > 0.5 ? '#ffb347' : '#fff1c9'}" opacity="0"><animate attributeName="cy" from="${H}" to="150" dur="${d}s" begin="-${f(r() * d)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="${d}s" begin="-${f(r() * d)}s" repeatCount="indefinite"/></circle>\n`;
  }
  s += `</g>
<g><path d="${wave(205, 16, 600, 0)}" fill="url(#w2)" opacity=".45"><animateTransform attributeName="transform" type="translate" from="-600 0" to="0 0" dur="13s" repeatCount="indefinite"/></path></g>
<g><path d="${wave(228, 14, 600, 2)}" fill="url(#w1)" opacity=".7"><animateTransform attributeName="transform" type="translate" from="0 0" to="-600 0" dur="9s" repeatCount="indefinite"/></path></g>
<g><path d="${wave(255, 12, 300, 1)}" fill="url(#w3)" opacity=".95"><animateTransform attributeName="transform" type="translate" from="0 0" to="-300 0" dur="6s" repeatCount="indefinite"/></path></g>
<text x="600" y="287" text-anchor="middle" font-family="${MONO}" font-size="13" letter-spacing="3" fill="#fff1e6" opacity=".9">© GIHAN ANJANA  ·  BUILT WITH EMBERS &amp; CURIOSITY</text>
</svg>`;
  write('footer.svg', s);
})();
