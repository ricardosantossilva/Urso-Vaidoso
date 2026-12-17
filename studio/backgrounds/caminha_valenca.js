// New backgrounds (2026-12-17 19:00): caminhaSVG (Caminha-style riverside main square at sunset with a granite clock tower,
// a Renaissance fountain with arcing drops, granite houses with wooden balconies and windows lighting up, drifting clouds and gulls),
// valencaSVG (Valença-style star-shaped fortress walls with bastions and sentry boxes over the Minho river at dusk,
// river ripples, a waving flag, lanterns on the walls, twinkling stars and a crescent moon)
const W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function caminhaSVG(t = 0) {
  // drifting clouds high (kept mostly above y 200 or faint)
  let clouds = '';
  for (let i = 0; i < 3; i++) {
    const x = ((t * 18 + i * 420) % 1400) - 200;
    clouds += `<g opacity=".55"><ellipse cx="${x}" cy="${120 + i * 40}" rx="120" ry="34" fill="#FFE2C6"/><ellipse cx="${x + 70}" cy="${105 + i * 40}" rx="80" ry="30" fill="#FFE2C6"/></g>`;
  }
  // gulls
  let gulls = '';
  for (let i = 0; i < 3; i++) {
    const x = ((t * 60 + i * 300) % 1300) - 100, y = 420 + i * 50 + Math.sin(t * 2 + i) * 15, w = Math.sin(t * 8 + i) * 10;
    gulls += `<path d="M${x - 24} ${y} Q${x - 12} ${y - 12 - w} ${x} ${y} Q${x + 12} ${y - 12 - w} ${x + 24} ${y}" stroke="#3A2E3A" stroke-width="4" fill="none"/>`;
  }
  // granite houses with balconies
  const house = (x, w, h, c, k) => {
    let win = '';
    for (let r = 0; r < 2; r++) for (let j = 0; j < 2; j++) {
      const lit = (Math.floor(t * 0.7) + k + r + j * 2) % 4 !== 0;
      win += `<rect x="${x + 30 + j * (w / 2)}" y="${1000 - h + 60 + r * 140}" width="${w / 2 - 60}" height="80" fill="${lit ? '#FFD98A' : '#3E4A5A'}"/>`;
    }
    return `<rect x="${x}" y="${1000 - h}" width="${w}" height="${h}" fill="${c}"/><path d="M${x - 10} ${1000 - h} L${x + w / 2} ${1000 - h - 50} L${x + w + 10} ${1000 - h} Z" fill="#B65A3A"/>${win}<rect x="${x + 20}" y="${1000 - h + 150}" width="${w - 40}" height="10" fill="#5A3A26"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${x + 26 + i * (w - 52) / 5}" y="${1000 - h + 120}" width="5" height="32" fill="#5A3A26"/>`).join('')}`;
  };
  // clock tower centre-right
  const hr = (t * 6) % 360, mn = (t * 72) % 360;
  const tower = `<g><rect x="690" y="460" width="190" height="560" fill="#9C9590"/>
    ${Array.from({ length: 10 }, (_, i) => `<line x1="690" y1="${500 + i * 52}" x2="880" y2="${500 + i * 52}" stroke="#827A74" stroke-width="3"/>`).join('')}
    ${Array.from({ length: 5 }, (_, i) => `<rect x="${690 + i * 40}" y="425" width="26" height="40" fill="#9C9590"/>`).join('')}
    <circle cx="785" cy="600" r="62" fill="#F6EEDC" stroke="#3A2E2A" stroke-width="7"/>
    <line x1="785" y1="600" x2="${785 + Math.sin(hr * Math.PI / 180) * 32}" y2="${600 - Math.cos(hr * Math.PI / 180) * 32}" stroke="#222" stroke-width="7" stroke-linecap="round"/>
    <line x1="785" y1="600" x2="${785 + Math.sin(mn * Math.PI / 180) * 50}" y2="${600 - Math.cos(mn * Math.PI / 180) * 50}" stroke="#222" stroke-width="4" stroke-linecap="round"/>
    <path d="M745 1020 L745 900 Q785 840 825 900 L825 1020 Z" fill="#3A2E2A"/></g>`;
  // fountain with arcing drops
  let drops = '';
  for (let i = 0; i < 12; i++) {
    const p = ((t * 0.9 + i / 12) % 1), side = i % 2 ? 1 : -1;
    const x = 300 + side * p * 110, y = 930 - Math.sin(p * Math.PI) * 90 + p * 40;
    drops += `<circle cx="${x}" cy="${y}" r="7" fill="#9ED3F0" opacity="${1 - p * 0.6}"/>`;
  }
  const fountain = `<ellipse cx="300" cy="1030" rx="170" ry="34" fill="#7E8A92"/><rect x="140" y="990" width="320" height="44" fill="#A7A29C"/><rect x="285" y="900" width="30" height="100" fill="#A7A29C"/><ellipse cx="300" cy="900" rx="70" ry="16" fill="#A7A29C"/><circle cx="300" cy="880" r="16" fill="#A7A29C"/>${drops}`;
  return W2(`<rect width="1080" height="1920" fill="url(#skyC)"/>
   <circle cx="200" cy="560" r="70" fill="#FFC36B" opacity=".9"/>
   ${clouds}${gulls}
   ${house(-20, 260, 420, '#C9C1B6', 0)}${house(250, 220, 360, '#E9D9BE', 1)}${house(880, 220, 400, '#D3C7B5', 2)}
   ${tower}
   <rect y="1000" width="1080" height="920" fill="#B9AFA2"/>
   ${Array.from({ length: 30 }, (_, i) => `<rect x="${(i % 10) * 110 + ((i / 10 | 0) % 2) * 55}" y="${1060 + (i / 10 | 0) * 70}" width="100" height="60" rx="6" fill="#A79D90"/>`).join('')}
   ${fountain}
   <rect y="1290" width="1080" height="630" fill="#9E9386"/>`,
    `<linearGradient id="skyC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E6FA8"/><stop offset=".45" stop-color="#F4A574"/><stop offset="1" stop-color="#FFD9A8"/></linearGradient>`);
}

function valencaSVG(t = 0) {
  let stars = '';
  for (let i = 0; i < 26; i++) {
    const x = (i * 137) % 1080, y = 60 + (i * 89) % 340, o = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i));
    stars += `<circle cx="${x}" cy="${y}" r="${2 + (i % 3)}" fill="#fff" opacity="${o}"/>`;
  }
  // river with ripples
  let rip = '';
  for (let i = 0; i < 14; i++) {
    const x = ((t * 40 + i * 160) % 1300) - 100, y = 1010 + (i % 5) * 26;
    rip += `<rect x="${x}" y="${y}" width="${60 + (i % 3) * 30}" height="4" rx="2" fill="#9FC3E0" opacity=".5"/>`;
  }
  // far bank hills (Spanish side, generic)
  // fortress walls with bastion points (star shape)
  const wall = `<path d="M-20 980 L120 900 L260 960 L400 860 L560 940 L700 850 L860 930 L1100 880 L1100 1000 L-20 1000 Z" fill="#8C7F6E"/>
   <path d="M-20 980 L120 900 L260 960 L400 860 L560 940 L700 850 L860 930 L1100 880" stroke="#6E6252" stroke-width="10" fill="none"/>`;
  // sentry boxes (guaritas)
  const garita = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-18" y="-50" width="36" height="50" fill="#A39684"/><path d="M-24 -50 Q0 -90 24 -50 Z" fill="#A39684"/><rect x="-6" y="-38" width="12" height="20" fill="#2A2420"/></g>`;
  // lanterns flicker
  let lant = '';
  [[200, 930], [480, 900], [780, 890], [960, 905]].forEach(([x, y], i) => {
    const f = 0.7 + 0.3 * Math.sin(t * 9 + i * 2);
    lant += `<circle cx="${x}" cy="${y - 30}" r="${26 * f}" fill="#FFD98A" opacity=".35"/><circle cx="${x}" cy="${y - 30}" r="9" fill="#FFE6A8"/>`;
  });
  const fa = Math.sin(t * 4) * 10;
  const flag = `<line x1="700" y1="850" x2="700" y2="720" stroke="#3A2E2A" stroke-width="6"/><path d="M700 722 Q${740} ${730 + fa} 780 ${725} L780 770 Q740 ${775 + fa} 700 768 Z" fill="#2FA36B"/><path d="M700 722 Q718 ${726 + fa / 2} 730 724 L730 770 Q718 ${772 + fa / 2} 700 768 Z" fill="#C8202C"/>`;
  return W2(`<rect width="1080" height="1920" fill="url(#skyV)"/>${stars}
   <path d="M840 140 a60 60 0 1 0 50 90 a48 48 0 1 1 -50 -90 Z" fill="#FFF3C4"/>
   <path d="M-20 700 Q200 620 420 690 T860 660 T1100 690 L1100 780 L-20 780 Z" fill="#3B4766"/>
   <rect y="760" width="1080" height="240" fill="#2C3A5C"/>
   ${wall}${garita(120, 900)}${garita(400, 860)}${garita(860, 930)}${flag}${lant}
   <rect y="1000" width="1080" height="160" fill="#29466E"/>${rip}
   <rect y="1150" width="1080" height="770" fill="#4F5B3E"/>
   <rect y="1150" width="1080" height="18" fill="#3E482F"/>
   <rect y="1300" width="1080" height="620" fill="#6E6252"/>
   ${Array.from({ length: 24 }, (_, i) => `<rect x="${(i % 8) * 140 + ((i / 8 | 0) % 2) * 70}" y="${1320 + (i / 8 | 0) * 90}" width="130" height="80" rx="6" fill="#7E7262"/>`).join('')}`,
    `<linearGradient id="skyV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14204A"/><stop offset=".6" stop-color="#46437A"/><stop offset="1" stop-color="#C77A7A"/></linearGradient>`);
}
