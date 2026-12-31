// 2026-12-31 11:00 O Urso responde #35 Parte 1: vivendaSVG (suburban family house (vivenda) driveway at night on New Year's Eve with a golden sports car and a small red hatchback parked side by side, a garage door, windows lighting up, bursting fireworks, twinkling stars and a crescent moon), caveSVG (Bairrada-style sparkling wine cellar (cave de espumante) with stone vaults, riddling racks of tilted bottles, a swinging lantern, oak barrels, a bottle popping its cork with rising bubbles and a 'ESPUMANTE' sign)
const WB = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function carSVG(x, y, body, s = 1, sporty = false) {
  const roof = sporty
    ? `<path d="M70 40 Q120 -10 220 -6 Q290 0 330 40 Z" fill="${body}"/><path d="M95 38 Q130 4 210 4 L220 38 Z" fill="#9FC4E8"/><path d="M232 38 L226 6 Q280 10 310 38 Z" fill="#9FC4E8"/>`
    : `<path d="M60 40 L95 -30 L260 -30 L300 40 Z" fill="${body}"/><path d="M80 38 L105 -18 L170 -18 L170 38 Z" fill="#9FC4E8"/><path d="M182 38 L182 -18 L250 -18 L280 38 Z" fill="#9FC4E8"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${roof}<rect x="0" y="36" width="400" height="80" rx="30" fill="${body}"/><rect x="10" y="70" width="380" height="8" fill="rgba(0,0,0,.15)"/><circle cx="90" cy="118" r="38" fill="#1B1B22"/><circle cx="90" cy="118" r="16" fill="#C9CED6"/><circle cx="310" cy="118" r="38" fill="#1B1B22"/><circle cx="310" cy="118" r="16" fill="#C9CED6"/><rect x="380" y="56" width="22" height="18" rx="6" fill="#FFE9A0"/><rect x="-2" y="56" width="16" height="16" rx="5" fill="#E2365B"/></g>`;
}

function vivendaSVG(t = 0) {
  let stars = ''; for (let i = 0; i < 40; i++) { const x = (i * 97) % 1080, y = 40 + (i * 53) % 600; stars += `<circle cx="${x}" cy="${y}" r="${2 + (i % 3)}" fill="#fff" opacity="${0.35 + 0.65 * Math.abs(Math.sin(t * 2 + i))}"/>`; }
  let fw = '';
  [[200, 480, 0, '#FFD45C'], [820, 420, 0.8, '#E2365B'], [520, 560, 1.6, '#6FE3C0'], [360, 380, 2.3, '#9F8CFF']].forEach(([cx, cy, off, c]) => {
    const p = ((t + off) % 2.4) / 2.4; const r = 30 + p * 150; const op = p < 0.15 ? p / 0.15 : 1 - (p - 0.15) / 0.85;
    for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; fw += `<line x1="${cx + Math.cos(a) * r * 0.45}" y1="${cy + Math.sin(a) * r * 0.45 + p * 30}" x2="${cx + Math.cos(a) * r}" y2="${cy + Math.sin(a) * r + p * 40}" stroke="${c}" stroke-width="7" stroke-linecap="round" opacity="${Math.max(0, op)}"/>`; }
  });
  let win = ''; for (let i = 0; i < 4; i++) { const on = Math.sin(t * 0.9 + i * 1.7) > -0.4; win += `<rect x="${150 + i * 210}" y="930" width="130" height="150" rx="8" fill="${on ? '#FFD98A' : '#2B3550'}" stroke="#F4EFE6" stroke-width="10"/>`; }
  const gd = 0.5 + 0.5 * Math.sin(t * 1.3);
  return WB(`<rect width="1080" height="1920" fill="url(#sky)"/>${stars}<circle cx="930" cy="160" r="60" fill="#FFF3C4"/><circle cx="905" cy="145" r="58" fill="#1A2350"/>${fw}
  <path d="M0 860 L0 760 Q300 720 540 760 Q800 720 1080 770 L1080 860 Z" fill="#141B3A"/>
  <path d="M80 880 L540 620 L1000 880 Z" fill="#B65A3A"/><rect x="110" y="870" width="860" height="480" fill="#F4EFE6"/>${win}
  <rect x="300" y="1120" width="480" height="230" fill="#7A8396"/>${[0, 1, 2, 3, 4].map(i => `<rect x="300" y="${1130 + i * 44}" width="480" height="6" fill="#5E6678"/>`).join('')}
  <rect x="440" y="840" width="200" height="40" rx="8" fill="#0B2343"/><text x="540" y="870" font-family="Inter" font-weight="900" font-size="26" fill="#FFD45C" text-anchor="middle">CASA 2026→2027</text>
  <rect x="0" y="1350" width="1080" height="570" fill="#3A3F4B"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${i * 200 - 40}" y="1350" width="120" height="570" fill="#444A57" opacity=".5"/>`).join('')}
  ${carSVG(20, 1270, '#E3B341', 1.05, true)}${carSVG(620, 1275, '#C8202C', 0.98, false)}
  <circle cx="90" cy="1330" r="${18 + gd * 6}" fill="#FFE9A0" opacity="${0.3 + 0.3 * gd}"/>`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1230"/><stop offset="1" stop-color="#2A2F6B"/></linearGradient>`);
}

function caveSVG(t = 0) {
  const sw = Math.sin(t * 1.6) * 10;
  let racks = '';
  [80, 760].forEach((rx, ri) => {
    racks += `<path d="M${rx} 1500 L${rx + 120} 900 L${rx + 240} 1500 Z" fill="#6B4A32"/><path d="M${rx + 20} 1500 L${rx + 120} 960 L${rx + 220} 1500 Z" fill="#7E5A3D"/>`;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { const bx = rx + 70 + c * 50 - r * 0 , by = 1000 + r * 85; racks += `<g transform="translate(${bx} ${by}) rotate(${-50 + ri * 0})"><rect x="-9" y="0" width="18" height="60" rx="8" fill="#1F4D2E"/><rect x="-5" y="-14" width="10" height="16" fill="#C9A43A"/></g>`; }
  });
  let bub = ''; for (let i = 0; i < 12; i++) { const p = ((t * 0.7 + i / 12) % 1); bub += `<circle cx="${540 + Math.sin(i * 2 + t * 3) * 40}" cy="${1220 - p * 420}" r="${5 + (i % 4) * 2}" fill="#FFF6C8" opacity="${1 - p}"/>`; }
  const cork = ((t * 0.6) % 1); const cy = 1240 - cork * 520;
  return WB(`<rect width="1080" height="1920" fill="#3B2A22"/>
  ${[0, 1, 2].map(i => `<path d="M${i * 360} 900 L${i * 360} 520 Q${i * 360 + 180} 330 ${i * 360 + 360} 520 L${i * 360 + 360} 900 Z" fill="#5A4436" stroke="#7A6352" stroke-width="16"/>`).join('')}
  ${Array.from({ length: 40 }, (_, i) => `<rect x="${(i % 10) * 108 + ((Math.floor(i / 10) % 2) * 54)}" y="${900 + Math.floor(i / 10) * 60}" width="104" height="56" fill="#6E5646" opacity=".55"/>`).join('')}
  <rect x="380" y="560" width="320" height="90" rx="14" fill="#0B2343"/><text x="540" y="622" font-family="Lora,serif" font-weight="700" font-size="50" fill="#FFD45C" text-anchor="middle">ESPUMANTE</text>
  <line x1="540" y1="380" x2="${540 + sw * 3}" y2="470" stroke="#222" stroke-width="5"/><g transform="translate(${540 + sw * 3} 470)"><rect x="-30" y="0" width="60" height="70" rx="10" fill="#2A2A2A"/><rect x="-20" y="10" width="40" height="50" fill="#FFC84A" opacity="${0.75 + 0.25 * Math.sin(t * 9)}"/></g>
  ${racks}
  <ellipse cx="540" cy="1420" rx="170" ry="60" fill="#7E5A3D"/><rect x="370" y="1300" width="340" height="120" fill="#8E6644"/><ellipse cx="540" cy="1300" rx="170" ry="50" fill="#A57A52"/>
  <g transform="translate(540 1250) rotate(-12)"><rect x="-26" y="0" width="52" height="150" rx="20" fill="#1F4D2E"/><rect x="-12" y="-36" width="24" height="40" fill="#C9A43A"/></g>
  ${bub}<rect x="${520}" y="${cy}" width="24" height="30" rx="8" fill="#D9B27A" transform="rotate(${cork * 540} ${532} ${cy + 15})"/>
  <rect x="0" y="1500" width="1080" height="420" fill="#2C201A"/>`);
}
