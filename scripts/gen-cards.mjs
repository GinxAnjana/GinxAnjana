import { C, MONO, SANS, rng, f, f4, write, open, glowFilters, esc } from './lib.mjs';

/* ============================== ABOUT TERMINAL ============================== */
(function about() {
  const K = '#ff7a45', S = '#ffb347', Fn = '#ffd9a0', Cm = '#8a6558', T = '#f5e6dc', P = '#c9a595', N = '#ff8a65', G = '#ff5a1f';
  const lines = [
    [['$ ', G], ['python about_me.py', T]],
    [['# Gihan Anjana · Kandy, Sri Lanka (GMT +5:30) · open to global remote', Cm]],
    [['class ', K], ['Engineer', Fn], [':', P]],
    [['    name      ', T], ['= ', P], ['"Gihan Anjana"', S]],
    [['    roles     ', T], ['= ', P], ['["AI & ML Engineer", "Full-Stack Developer"]', S]],
    [['    education ', T], ['= ', P], ['[', P]],
    [['        ', T], ['"BSc (Hons) Artificial Intelligence · Kingston University London"', S], [',', P]],
    [['        ', T], ['"HND Computing & Software Engineering · Cardiff Metropolitan"', S], [',', P]],
    [['        ', T], ['"Diploma in Software Engineering · NIBM"', S], [',', P]],
    [['    ]', P]],
    [['    focus     ', T], ['= ', P], ['["Deep Learning", "NLP", "Computer Vision", "GenAI & RAG"]', S]],
    [['    now       ', T], ['= ', P], ['"Software Engineer Intern @ Cerox Engineering"', S]],
    [['    freelance ', T], ['= ', P], ['since(', Fn], ['2023', N], [')', Fn]],
    [['    building  ', T], ['= ', P], ['"Explainable ML for F1 race outcome prediction"', S]],
    [['    status    ', T], ['= ', P], ['"open to global remote work"', S]],
    [['$ ', G]],
  ];
  const CW = 10.2, LH = 27, X0 = 44, Y0 = 100, FS = 17, W = 1000;
  const H = Y0 + lines.length * LH + 34;
  const D = 26;
  let t = 0.7;
  const timing = lines.map((ln, i) => {
    const chars = ln.reduce((a, [x]) => a + x.length, 0);
    const start = t;
    const dur = i === lines.length - 1 ? 0 : Math.max(0.35, chars * 0.024);
    t = start + dur + 0.18;
    return { chars, start, end: start + dur };
  });
  const hold = 23.2, wipe = 23.9;
  if (timing[timing.length - 1].start > hold - 1) throw new Error('about timing too long ' + t);
  let s = open(W, H, 'About Me — terminal card', 'Animated terminal window that types out Gihan Anjana\'s profile: AI & ML engineer and full-stack developer in Kandy, Sri Lanka; BSc (Hons) AI at Kingston University London; HND Computing & Software Engineering at Cardiff Metropolitan; Diploma at NIBM; focus on deep learning, NLP, computer vision, GenAI and RAG; software engineer intern at Cerox Engineering; freelance since 2023.');
  s += `<defs>${glowFilters}
<linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0c0b"/><stop offset="1" stop-color="#1b0709"/></linearGradient>
<linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset=".5" stop-color="#ff5a1f"/><stop offset="1" stop-color="#b3120a"/></linearGradient>
<pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#fff" opacity=".025"/></pattern>
<clipPath id="win"><rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="18"/></clipPath>
</defs>
<rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="18" fill="#ff5a1f" opacity=".35" filter="url(#blur16)"><animate attributeName="opacity" values=".18;.45;.18" dur="4s" repeatCount="indefinite"/></rect>
<g clip-path="url(#win)"><rect x="10" y="10" width="${W - 20}" height="${H - 20}" fill="#120406"/>
<rect x="10" y="10" width="${W - 20}" height="52" fill="url(#chrome)"/>
<circle cx="42" cy="36" r="7" fill="#ff5f57"/><circle cx="66" cy="36" r="7" fill="#ffbd2e"/><circle cx="90" cy="36" r="7" fill="#28c840"/>
<text x="${W / 2}" y="42" text-anchor="middle" font-family="${MONO}" font-size="15" fill="#c9a595">gihan@kandy: ~/about_me.py</text>
<rect x="10" y="62" width="${W - 20}" height="1" fill="#ff5a1f" opacity=".5"/>
<rect x="10" y="62" width="${W - 20}" height="${H - 72}" fill="url(#scan)"/>\n`;
  lines.forEach((ln, i) => {
    const y = Y0 + i * LH, { chars, start, end } = timing[i];
    const full = Math.ceil(chars * CW) + 12;
    const isLast = i === lines.length - 1;
    s += `<g font-family="${MONO}" font-size="${FS}" xml:space="preserve">`;
    let tx = `<text x="${X0}" y="${y}">`;
    ln.forEach(([txt, col]) => { tx += `<tspan fill="${col}">${esc(txt)}</tspan>`; });
    tx += `</text>`;
    if (!isLast) s += tx;
    if (i < lines.length - 1) {
      const kt = [0, start / D, end / D, hold / D, wipe / D, 1].map(f4).join(';');
      const xv = [X0, X0, X0 + full, X0 + full, X0, X0].join(';');
      s += `<rect x="${X0}" y="${y - 20}" width="${full + 14}" height="26" fill="#120406"><animate attributeName="x" values="${xv}" keyTimes="${kt}" dur="${D}s" repeatCount="indefinite"/></rect>`;
      const ct = [0, start / D, (end + 0.25) / D, 1].map(f4).join(';');
      s += `<rect x="${X0}" y="${y - 17}" width="9" height="21" fill="#ffb347" opacity="0"><animate attributeName="x" values="${xv}" keyTimes="${kt}" dur="${D}s" repeatCount="indefinite"/><animate attributeName="opacity" calcMode="discrete" values="0;1;0;0" keyTimes="${ct}" dur="${D}s" repeatCount="indefinite"/></rect>`;
    } else {
      const kt = [0, start / D, hold / D, (hold + 0.01) / D, 1].map(f4).join(';');
      s += `<g opacity="0"><animate attributeName="opacity" calcMode="discrete" values="0;1;1;0;0" keyTimes="${kt}" dur="${D}s" repeatCount="indefinite"/>${tx}<rect x="${X0 + 2 * CW}" y="${y - 17}" width="9" height="21" fill="#ffb347"><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.5;.5;1" dur="1s" repeatCount="indefinite"/></rect></g>`;
    }
    s += `</g>\n`;
  });
  s += `</g><rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="18" fill="none" stroke="url(#bd)" stroke-width="2"/></svg>`;
  write('about-terminal.svg', s);
})();

/* ============================== SKILLS 3D ============================== */
(function skills() {
  const groups = [
    { name: 'AI / MACHINE LEARNING', col: '#ff5a1f', w: 690, skew: -2.2, items: ['Python', 'PyTorch', 'TensorFlow', 'scikit-learn', 'OpenCV', 'Pandas', 'Hugging Face', 'LangChain', 'MLflow', 'Streamlit'] },
    { name: 'WEB', col: '#ffb347', w: 410, skew: 2.2, items: ['React', 'TypeScript', 'Node.js', 'Express', 'FastAPI', 'Tailwind'] },
    { name: 'MOBILE', col: '#ffb347', w: 356, skew: -2.6, items: ['Kotlin', 'Flutter', 'React Native', 'Android Studio'] },
    { name: 'DESKTOP', col: '#ff5a1f', w: 356, skew: 0, items: ['Java', 'JavaFX', 'C#', 'C++'] },
    { name: 'DATA / DEVOPS', col: '#ff7a3d', w: 356, skew: 2.6, items: ['MongoDB', 'MySQL', 'Redis', 'Firebase', 'Docker', 'Git', 'Postman'] },
  ];
  const PAD = 24, CH = 34, GAP = 10, ROW = 46;
  groups.forEach((g) => {
    let x = 0, row = 0; g.chips = [];
    g.items.forEach((t) => {
      const w = Math.round(t.length * 9.2 + 42);
      if (x + w > g.w - 2 * PAD) { x = 0; row++; }
      g.chips.push({ t, x, row, w }); x += w + GAP;
    });
    g.rows = row + 1;
    g.h = 74 + g.rows * ROW + 12;
  });
  const row1 = Math.max(groups[0].h, groups[1].h), row2 = Math.max(groups[2].h, groups[3].h, groups[4].h);
  const layout = [[35, 40, row1], [35 + 690 + 30, 40, row1], [35, 40 + row1 + 56, row2], [35 + 356 + 31, 40 + row1 + 56, row2], [35 + 2 * 356 + 62, 40 + row1 + 56, row2]];
  const W = 1200, H = 40 + row1 + 56 + row2 + 56;
  let s = open(W, H, 'Tech stack — 3D skill cards', 'Tilted glass cards listing the tech stack grouped as AI/ML, Web, Mobile, Desktop and Data/DevOps.');
  s += `<defs>${glowFilters}
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset=".5" stop-color="#ff5a1f" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></linearGradient>
<linearGradient id="bevel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1c9" stop-opacity=".75"/><stop offset=".4" stop-color="#ff5a1f" stop-opacity=".35"/><stop offset="1" stop-color="#b3120a" stop-opacity=".6"/></linearGradient>
<radialGradient id="floor" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#3a0a09"/><stop offset="1" stop-color="#0c0205"/></radialGradient>
<pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#ff5a1f" opacity=".18"/></pattern>
</defs>
<rect width="${W}" height="${H}" rx="22" fill="url(#floor)"/><rect width="${W}" height="${H}" rx="22" fill="url(#dots)"/>\n`;
  groups.forEach((g, gi) => {
    const [x, y, h] = layout[gi];
    const cx = g.w / 2;
    s += `<g transform="translate(${x} ${y})"><g transform="translate(${cx} 0) skewY(${g.skew}) translate(${-cx} 0)">
<rect x="6" y="${h + 6}" width="${g.w - 12}" height="22" rx="11" fill="${g.col}" opacity=".35" filter="url(#blur16)"><animate attributeName="opacity" values=".4;.18;.4" dur="${5 + gi * 0.6}s" repeatCount="indefinite"/></rect>
<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="${5 + gi * 0.6}s" begin="-${gi * 1.1}s" repeatCount="indefinite"/>
<rect width="${g.w}" height="${h}" rx="22" fill="#170608" fill-opacity=".92"/>
<rect width="${g.w}" height="${h}" rx="22" fill="url(#glass)"/>
<rect x="1.5" y="1.5" width="${g.w - 3}" height="${h - 3}" rx="21" fill="none" stroke="url(#bevel)" stroke-width="2"/>
<rect x="${PAD}" y="30" width="5" height="22" rx="2.5" fill="${g.col}" filter="url(#glow)"/>
<text x="${PAD + 16}" y="48" font-family="${SANS}" font-weight="800" font-size="19" letter-spacing="2.5" fill="#fff1e6">${g.name}</text>
<text x="${g.w - PAD}" y="48" text-anchor="end" font-family="${MONO}" font-size="14" fill="${g.col}">${String(g.items.length).padStart(2, '0')}</text>
<rect x="${PAD}" y="62" width="${g.w - 2 * PAD}" height="1" fill="${g.col}" opacity=".35"/>\n`;
    g.chips.forEach((c, ci) => {
      const cxp = PAD + c.x, cyp = 78 + c.row * ROW;
      s += `<g><rect x="${cxp}" y="${cyp}" width="${c.w}" height="${CH}" rx="17" fill="${g.col}" fill-opacity=".13" stroke="${g.col}" stroke-opacity=".6"/><circle cx="${cxp + 17}" cy="${cyp + 17}" r="3.6" fill="${g.col}" filter="url(#glow)"><animate attributeName="opacity" values="1;.3;1" dur="${2.2 + (ci % 4) * 0.5}s" begin="-${ci * 0.3}s" repeatCount="indefinite"/></circle><text x="${cxp + 29}" y="${cyp + 22}" font-family="${SANS}" font-weight="600" font-size="15" fill="#ffe8d6">${esc(c.t)}</text><animateTransform attributeName="transform" type="translate" values="0 0;0 -2.5;0 0" dur="${3 + (ci % 3)}s" begin="-${ci * 0.45}s" repeatCount="indefinite"/></g>\n`;
    });
    s += `</g></g></g>\n`;
  });
  s += `</svg>`;
  write('skills-3d.svg', s);
})();

/* ============================== SKILL BARS ============================== */
(function bars() {
  const items = [
    ['Python & Data Science', 95], ['Deep Learning · PyTorch / TensorFlow', 90], ['Computer Vision & Video AI', 88], ['NLP · GenAI · RAG', 85],
    ['Full-Stack Web · React / Node', 88], ['APIs · FastAPI / Express', 86], ['Mobile · Flutter / Kotlin', 78], ['MLOps · Docker / MLflow', 80],
  ];
  const W = 1200, H = 440, BW = 500;
  let s = open(W, H, 'Skill levels', 'Animated glowing progress bars: Python 95%, Deep Learning 90%, Computer Vision 88%, NLP/GenAI/RAG 85%, Full-Stack Web 88%, APIs 86%, Mobile 78%, MLOps 80%.');
  s += `<defs>${glowFilters}
<linearGradient id="fill" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b3120a"/><stop offset=".6" stop-color="#ff5a1f"/><stop offset="1" stop-color="#ffb347"/></linearGradient>
<linearGradient id="trk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity=".06"/></linearGradient>
<linearGradient id="panel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d0709"/><stop offset="1" stop-color="#0c0205"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" rx="22" fill="url(#panel)"/><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="21" fill="none" stroke="#ff5a1f" stroke-opacity=".35" stroke-width="2"/>\n`;
  items.forEach(([label, pct], i) => {
    const col = i < 4 ? 0 : 1, row = i % 4;
    const x = col ? 640 : 60, y = 62 + row * 90;
    const w = BW * pct / 100, begin = (row * 0.25 + col * 0.12).toFixed(2);
    const common = `dur="8s" begin="${begin}s" repeatCount="indefinite"`;
    const kt = 'keyTimes="0;.22;.88;1"';
    s += `<text x="${x}" y="${y}" font-family="${SANS}" font-weight="700" font-size="18" fill="#ffe8d6">${esc(label)}</text>
<text x="${x + BW}" y="${y}" text-anchor="end" font-family="${MONO}" font-weight="700" font-size="17" fill="#ffb347">${pct}%</text>
<rect x="${x}" y="${y + 16}" width="${BW}" height="16" rx="8" fill="#2a0d0c"/><rect x="${x}" y="${y + 16}" width="${BW}" height="16" rx="8" fill="url(#trk)"/>
<rect x="${x}" y="${y + 16}" width="0" height="16" rx="8" fill="url(#fill)" filter="url(#glow)"><animate attributeName="width" values="0;${w};${w};0" ${kt} calcMode="spline" keySplines=".2 .7 .2 1;0 0 1 1;.6 0 .4 1" ${common}/></rect>
<circle cx="${x}" cy="${y + 24}" r="6" fill="#fff1c9" filter="url(#glow)" opacity="0"><animate attributeName="cx" values="${x};${x + w};${x + w};${x}" ${kt} calcMode="spline" keySplines=".2 .7 .2 1;0 0 1 1;.6 0 .4 1" ${common}/><animate attributeName="opacity" values="1;1;1;0" ${kt} ${common}/></circle>\n`;
  });
  s += `</svg>`;
  write('skill-bars.svg', s);
})();

/* ============================== SERVICES ============================== */
(function services() {
  const icons = {
    ai: '<rect x="12" y="12" width="24" height="24" rx="4"/><rect x="19" y="19" width="10" height="10" rx="2"/><path d="M18 6v6M30 6v6M18 36v6M30 36v6M6 18h6M6 30h6M36 18h6M36 30h6"/>',
    cv: '<path d="M4 24C12 10 36 10 44 24C36 38 12 38 4 24Z"/><circle cx="24" cy="24" r="7"/><circle cx="24" cy="24" r="2.5" fill="currentColor"/>',
    web: '<rect x="6" y="10" width="36" height="28" rx="4"/><path d="M6 18h36M20 26l-5 4 5 4M28 26l5 4-5 4"/>',
    mob: '<rect x="14" y="5" width="20" height="38" rx="4"/><path d="M21 37h6"/>',
    desk: '<rect x="5" y="8" width="38" height="25" rx="3"/><path d="M17 41h14M24 33v8"/>',
    cloud: '<path d="M14 37a9 9 0 0 1-1-18 12 12 0 0 1 23 3 8 8 0 0 1-1 15Z"/><path d="M20 28l4-4 4 4M24 24v10"/>',
  };
  const list = [
    ['01', 'ai', 'AI & Machine Learning', ['Deep learning, NLP, generative AI', 'and RAG pipelines that ship.'], ['Deep Learning', 'NLP', 'RAG']],
    ['02', 'cv', 'Computer Vision & Video AI', ['Detection, tracking and video', 'analytics on real-world footage.'], ['Detection', 'Tracking', 'Video AI']],
    ['03', 'web', 'Full-Stack Web', ['Fast, accessible web apps from', 'database to pixel-perfect UI.'], ['React', 'Node', 'FastAPI']],
    ['04', 'mob', 'Mobile Apps', ['Cross-platform and native apps', 'for Android and beyond.'], ['Kotlin', 'Flutter', 'RN']],
    ['05', 'desk', 'Desktop Apps', ['Robust desktop software built', 'with Java, JavaFX and C#.'], ['Java', 'JavaFX', 'C#']],
    ['06', 'cloud', 'APIs, Cloud & MLOps', ['Clean APIs, containers and', 'tracked, reproducible deploys.'], ['Docker', 'MLflow', 'Cloud']],
  ];
  const CWd = 350, CHt = 250, W = 1200, H = 40 + CHt * 2 + 40 + 40;
  const xs = [50, 425, 800];
  let s = open(W, H, 'Services — glass cards', 'Six services: AI & ML, Computer Vision & Video AI, Full-Stack Web, Mobile Apps, Desktop Apps (Java/JavaFX/C#), and APIs, Cloud & MLOps.');
  s += `<defs>${glowFilters}
<linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a1210"/><stop offset="1" stop-color="#150507"/></linearGradient>
<linearGradient id="hi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="bev" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1c9" stop-opacity=".8"/><stop offset=".45" stop-color="#ff5a1f" stop-opacity=".4"/><stop offset="1" stop-color="#b3120a" stop-opacity=".7"/></linearGradient>
<linearGradient id="ic" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5a1f" stop-opacity=".35"/><stop offset="1" stop-color="#b3120a" stop-opacity=".35"/></linearGradient>
<radialGradient id="bgr" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#2d0809"/><stop offset="1" stop-color="#0c0205"/></radialGradient>
</defs>
<rect width="${W}" height="${H}" rx="22" fill="url(#bgr)"/>\n`;
  list.forEach(([num, ic, title, desc, tags], i) => {
    const c = i % 3, rw = Math.floor(i / 3);
    const x = xs[c], y = 40 + rw * (CHt + 40);
    const skew = [3.2, 0, -3.2][c];
    const cx = CWd / 2;
    const pd = (3.2 + i * 0.5).toFixed(1);
    s += `<g transform="translate(${x} ${y})"><g transform="translate(${cx} 0) skewY(${skew}) translate(${-cx} 0)">
<rect x="-2" y="-2" width="${CWd + 4}" height="${CHt + 4}" rx="24" fill="none" stroke="#ff5a1f" stroke-width="4" filter="url(#blur8)" opacity=".4"><animate attributeName="opacity" values=".15;.75;.15" dur="${pd}s" begin="-${i * 0.6}s" repeatCount="indefinite"/></rect>
<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="${(5 + i * 0.4).toFixed(1)}s" begin="-${i}s" repeatCount="indefinite"/>
<rect width="${CWd}" height="${CHt}" rx="22" fill="url(#gl)"/><rect width="${CWd}" height="${CHt / 2}" rx="22" fill="url(#hi)"/>
<rect x="1.5" y="1.5" width="${CWd - 3}" height="${CHt - 3}" rx="21" fill="none" stroke="url(#bev)" stroke-width="2"/>
<text x="${CWd - 26}" y="62" text-anchor="end" font-family="${MONO}" font-weight="700" font-size="46" fill="#ff5a1f" opacity=".16">${num}</text>
<rect x="26" y="24" width="64" height="64" rx="18" fill="url(#ic)" stroke="#ff5a1f" stroke-opacity=".6"/>
<g transform="translate(34 32) scale(1.0)" fill="none" stroke="#ffb347" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" color="#ffb347" filter="url(#glow)">${icons[ic]}</g>
<text x="26" y="124" font-family="${SANS}" font-weight="800" font-size="21" fill="#fff1e6">${esc(title)}</text>
<text x="26" y="152" font-family="${SANS}" font-size="15" fill="#d8b8a8">${esc(desc[0])}</text>
<text x="26" y="173" font-family="${SANS}" font-size="15" fill="#d8b8a8">${esc(desc[1])}</text>
<rect x="26" y="192" width="${CWd - 52}" height="1" fill="#ff5a1f" opacity=".3"/>\n`;
    let tx = 26;
    tags.forEach((t) => {
      const w = Math.round(t.length * 7.6 + 24);
      s += `<rect x="${tx}" y="206" width="${w}" height="26" rx="13" fill="#ff5a1f" fill-opacity=".14" stroke="#ffb347" stroke-opacity=".45"/><text x="${tx + w / 2}" y="223" text-anchor="middle" font-family="${MONO}" font-size="12.5" fill="#ffd9a0">${esc(t)}</text>\n`;
      tx += w + 8;
    });
    s += `</g></g></g>\n`;
  });
  s += `</svg>`;
  write('services.svg', s);
})();
