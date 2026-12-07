// Backgrounds 2026-12-07 11:00 O Urso responde #18 Parte 1 (pension supplement)
// povoaSVG: Póvoa de Varzim-style seafront promenade on a sunny winter morning
// jardimSVG: Castelo Branco-style baroque bishop's garden (Jardim do Paço Episcopal) with box hedges
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function povoaSVG(t = 0) {
  const cl = (x0, y, s, sp) => { const x = ((x0 + t * sp) % 1400) - 200; return `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="70" ry="28"/><ellipse cx="45" cy="-18" rx="50" ry="30"/><ellipse cx="-40" cy="-10" rx="40" ry="22"/></g>`; };
  let waves = '';
  for (let r = 0; r < 5; r++) {
    const y = 930 + r * 45, ph = t * (1.6 + r * .3) + r;
    let d = `M0 ${y}`; for (let x = 0; x <= 1080; x += 40) d += ` L${x} ${y + Math.sin(x / 70 + ph) * 7}`;
    waves += `<path d="${d}" stroke="#E8F4FA" stroke-width="5" fill="none" opacity="${.75 - r * .1}"/>`;
  }
  const boat = (x, y, c, k) => { const b = Math.sin(t * 2 + k) * 6, r = Math.sin(t * 1.6 + k) * 3; return `<g transform="translate(${x} ${y + b}) rotate(${r})"><path d="M-80 0 L80 0 L60 34 L-60 34 Z" fill="${c}"/><rect x="-80" y="-6" width="160" height="10" fill="#fff"/><line x1="0" y1="0" x2="0" y2="-90" stroke="#5A4630" stroke-width="5"/><path d="M4 -86 L54 -30 L4 -30 Z" fill="#FBF5EA"/></g>`; };
  const gull = (k) => { const x = ((t * 70 + k * 330) % 1300) - 100, y = 380 + k * 60 + Math.sin(t * 2 + k) * 20, f = Math.sin(t * 9 + k) * 10; return `<path d="M${x - 26} ${y + f} Q ${x - 12} ${y - 10} ${x} ${y} Q ${x + 12} ${y - 10} ${x + 26} ${y + f}" stroke="#2B3440" stroke-width="5" fill="none"/>`; };
  const lamp = x => `<g transform="translate(${x} 1060)"><rect x="-6" y="0" width="12" height="230" fill="#1F2A36"/><path d="M-26 0 L26 0 L18 -40 L-18 -40 Z" fill="#1F2A36"/><circle cx="0" cy="-20" r="${12 + Math.sin(t * 3 + x) * 2}" fill="#FFE9A8" opacity=".85"/></g>`;
  return W(`<rect width="1080" height="1920" fill="url(#sky)"/>
   <circle cx="860" cy="560" r="80" fill="#FFF3C4"/><circle cx="860" cy="560" r="${110 + Math.sin(t * 2) * 8}" fill="#FFF3C4" opacity=".25"/>
   ${cl(100, 450, 1, 20)}${cl(700, 520, .8, 14)}${cl(1100, 420, 1.2, 18)}
   <rect y="880" width="1080" height="260" fill="#2F7FB0"/>
   ${waves}
   ${boat(250, 990, '#C8202C', 0)}${boat(640, 1020, '#2FA36B', 2)}${boat(900, 970, '#F2B33D', 4)}
   ${gull(0)}${gull(1)}${gull(2)}
   <path d="M0 1120 Q 540 1090 1080 1120 L1080 1240 L0 1240 Z" fill="#EBD8B0"/>
   <rect y="1230" width="1080" height="40" fill="#D9D2C5"/>
   ${[60, 300, 540, 780, 1020].map(x => `<rect x="${x - 6}" y="1180" width="12" height="60" fill="#E8E4DA"/>`).join('')}
   <rect y="1186" width="1080" height="8" fill="#E8E4DA"/>
   ${lamp(180)}${lamp(900)}
   <rect y="1270" width="1080" height="650" fill="#CFC6B6"/>
   ${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 100 - 40} 1270 q 50 30 100 0" stroke="#3C3F46" stroke-width="6" fill="none" opacity=".35"/>`).join('')}
   ${Array.from({ length: 10 }, (_, r) => Array.from({ length: 12 }, (_, i) => `<path d="M${i * 100 - 40 + (r % 2) * 50} ${1320 + r * 60} q 50 30 100 0" stroke="#3C3F46" stroke-width="5" fill="none" opacity=".22"/>`).join('')).join('')}`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7EC2EA"/><stop offset="1" stop-color="#D8EEF8"/></linearGradient>`);
}

function jardimSVG(t = 0) {
  const hedge = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#3E7D3A"/><rect x="${x + 6}" y="${y + 4}" width="${w - 12}" height="${h * .4}" rx="14" fill="#5A9A4E" opacity=".8"/>`;
  const cone = (x, y, s) => { const sw = Math.sin(t * 1.5 + x) * 2; return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${sw})"><path d="M0 -150 Q 46 -40 40 0 L-40 0 Q -46 -40 0 -150 Z" fill="#2F6A33"/><path d="M0 -150 Q 20 -60 14 0 L-4 0 Z" fill="#4F8F45" opacity=".7"/><rect x="-24" y="0" width="48" height="30" fill="#B65A3A"/></g>`; };
  const statue = x => `<g transform="translate(${x} 820)"><rect x="-34" y="60" width="68" height="90" fill="#D9D2C5"/><circle cx="0" cy="0" r="22" fill="#E8E4DA"/><path d="M-26 22 L26 22 L20 62 L-20 62 Z" fill="#E8E4DA"/></g>`;
  let drops = '';
  for (let i = 0; i < 14; i++) { const p = (t * .9 + i / 14) % 1, a = (i / 14) * Math.PI * 2; const x = 540 + Math.cos(a) * 70 * p, y = 1010 - 90 * Math.sin(Math.PI * p) + 40 * p; drops += `<circle cx="${x}" cy="${y}" r="5" fill="#CFEAF7" opacity="${1 - p * .6}"/>`; }
  let leaves = '';
  for (let i = 0; i < 6; i++) { const p = (t * .12 + i / 6) % 1; leaves += `<ellipse cx="${100 + i * 170 + Math.sin(t * 2 + i) * 30}" cy="${380 + p * 900}" rx="10" ry="5" fill="#C98A2E" transform="rotate(${t * 80 + i * 40} ${100 + i * 170} ${380 + p * 900})" opacity=".8"/>`; }
  return W(`<rect width="1080" height="1920" fill="url(#sk2)"/>
   <g fill="#fff" opacity=".85"><ellipse cx="${(200 + t * 15) % 1300 - 100}" cy="430" rx="90" ry="26"/><ellipse cx="${(800 + t * 10) % 1300 - 100}" cy="500" rx="70" ry="20"/></g>
   <rect x="80" y="560" width="920" height="260" fill="#EDE3CF"/>
   <path d="M60 560 L540 470 L1020 560 Z" fill="#B65A3A"/>
   ${Array.from({ length: 9 }, (_, i) => `<rect x="${130 + i * 95}" y="620" width="50" height="90" rx="22" fill="#4A5E73"/><rect x="${126 + i * 95}" y="612" width="58" height="10" fill="#D9D2C5"/>`).join('')}
   <rect x="80" y="800" width="920" height="22" fill="#D9D2C5"/>
   ${statue(200)}${statue(880)}
   <rect y="820" width="1080" height="1100" fill="#D8C9A6"/>
   ${hedge(40, 930, 380, 70)}${hedge(660, 930, 380, 70)}
   <ellipse cx="540" cy="1050" rx="150" ry="40" fill="#9FB3C8"/><ellipse cx="540" cy="1045" rx="130" ry="30" fill="#6FB0D6"/>
   <rect x="528" y="960" width="24" height="90" fill="#D9D2C5"/><ellipse cx="540" cy="960" rx="40" ry="12" fill="#D9D2C5"/>
   ${drops}
   ${hedge(0, 1110, 300, 90)}${hedge(780, 1110, 300, 90)}
   <path d="M330 1100 L750 1100 L900 1920 L180 1920 Z" fill="#E6D8B8"/>
   ${cone(380, 1100, 1)}${cone(700, 1100, 1)}${cone(120, 1110, .8)}${cone(960, 1110, .8)}
   ${hedge(-20, 1300, 240, 120)}${hedge(860, 1300, 240, 120)}
   ${leaves}`,
    `<linearGradient id="sk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CCBEB"/><stop offset="1" stop-color="#EAF4FA"/></linearGradient>`);
}
