// New backgrounds (2026-12-17): closetSVG (bear's dressing room with bulb-ringed vanity mirror, rotating tie carousel, suits rail, velvet armchair),
// merceariaSVG (neighbourhood grocery shop / mercearia with fruit crates, a swinging hanging scale, shelves of tins and a blinking 'PRECISA-SE' sign in the window)
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function closetSVG(t = 0) {
  // wallpaper stripes
  let stripes = '';
  for (let i = 0; i < 14; i++) stripes += `<rect x="${i * 80}" y="0" width="40" height="1300" fill="#5B2238" opacity=".35"/>`;
  // bulbs around mirror (mirror at top right area, below subtitle band)
  let bulbs = '';
  const mx = 600, my = 420, mw = 380, mh = 470;
  const pts = [];
  for (let i = 0; i <= 5; i++) pts.push([mx + i * mw / 5, my]);
  for (let i = 1; i <= 6; i++) pts.push([mx + mw, my + i * mh / 6]);
  for (let i = 1; i <= 6; i++) pts.push([mx, my + i * mh / 6]);
  pts.forEach((p, i) => {
    const on = (Math.floor(t * 4) + i) % 5 !== 0;
    bulbs += `<circle cx="${p[0]}" cy="${p[1]}" r="17" fill="${on ? '#FFF3C4' : '#B8A77A'}"/>${on ? `<circle cx="${p[0]}" cy="${p[1]}" r="30" fill="#FFE9A0" opacity=".25"/>` : ''}`;
  });
  // tie carousel rotating (left side)
  let ties = '';
  const cols = ['#C8202C', '#0B2343', '#E8A93A', '#2FA36B', '#7A2E3A', '#5DA7CF', '#F2D7A8', '#B65A3A'];
  for (let i = 0; i < 8; i++) {
    const a = t * 0.9 + i * Math.PI / 4;
    const x = 230 + Math.cos(a) * 130, z = Math.sin(a);
    const sc = 0.75 + 0.25 * (z + 1) / 2;
    ties += `<g transform="translate(${x} 560) scale(${sc})" opacity="${0.55 + 0.45 * (z + 1) / 2}"><path d="M-12 0 L12 0 L18 24 L0 190 L-18 24 Z" fill="${cols[i]}"/><rect x="-12" y="-14" width="24" height="16" fill="${cols[i]}"/></g>`;
  }
  // suits rail swaying
  let suits = '';
  for (let i = 0; i < 4; i++) {
    const sw = Math.sin(t * 1.6 + i) * 3;
    suits += `<g transform="translate(${110 + i * 105} 820) rotate(${sw})"><path d="M0 0 q -6 -20 6 -24" stroke="#C9B48E" stroke-width="5" fill="none"/><path d="M-50 10 L50 10 L58 230 L-58 230 Z" fill="${['#0B2343', '#2B3A55', '#3B2A20', '#0B2343'][i]}"/><path d="M-12 10 L0 80 L12 10 Z" fill="#F7F7F7"/><path d="M-4 20 L4 20 L6 70 L0 80 L-6 70Z" fill="#C8202C"/></g>`;
  }
  // sparkle on mirror
  const sp = (t * 0.7) % 1;
  return W(`<rect width="1080" height="1920" fill="url(#cw)"/>${stripes}
   <rect x="60" y="400" width="370" height="16" fill="#C9A24A"/>
   <rect x="225" y="400" width="10" height="160" fill="#C9A24A"/>${ties}
   <rect x="50" y="805" width="470" height="12" rx="6" fill="#C9A24A"/>${suits}
   <rect x="${mx - 30}" y="${my - 30}" width="${mw + 60}" height="${mh + 60}" rx="20" fill="#C9A24A"/>
   <rect x="${mx}" y="${my}" width="${mw}" height="${mh}" fill="url(#mir)"/>
   <path d="M${mx + 40 + sp * 260} ${my + 20} l60 0 l-120 ${mh - 40} l-60 0 Z" fill="#fff" opacity=".18"/>
   ${bulbs}
   <rect x="560" y="930" width="460" height="40" rx="8" fill="#7A2E3A"/><rect x="580" y="970" width="420" height="120" fill="#5B2238"/>
   <g transform="translate(700 925)"><rect x="-22" y="-60" width="44" height="60" rx="8" fill="#E2365B" opacity=".85"/><rect x="-8" y="-76" width="16" height="18" fill="#C9A24A"/></g>
   <g transform="translate(860 925)"><circle r="0" /><rect x="-40" y="-26" width="80" height="26" rx="6" fill="#F7F7F7"/><circle cx="0" cy="-34" r="16" fill="none" stroke="#C9A24A" stroke-width="6"/></g>
   <rect y="1300" width="1080" height="620" fill="#3B1C2A"/>
   ${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 130 - 20}" y="1300" width="64" height="620" fill="#4A2535"/>`).join('')}
   <ellipse cx="540" cy="1640" rx="460" ry="120" fill="#7A2E3A" opacity=".55"/>`,
    `<linearGradient id="cw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A2E48"/><stop offset="1" stop-color="#4A1C2E"/></linearGradient>
     <linearGradient id="mir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#DDEBF7"/><stop offset="1" stop-color="#9FB3C8"/></linearGradient>`);
}

function merceariaSVG(t = 0) {
  // shelves of tins on the back wall
  let shelves = '';
  const tc = ['#C8202C', '#E8A93A', '#2FA36B', '#0B2343', '#5DA7CF', '#F2D7A8'];
  for (let r = 0; r < 3; r++) {
    const y = 470 + r * 150;
    shelves += `<rect x="40" y="${y + 110}" width="560" height="14" fill="#8A5A3A"/>`;
    for (let i = 0; i < 9; i++) shelves += `<rect x="${60 + i * 60}" y="${y + 40}" width="46" height="70" rx="6" fill="${tc[(i + r * 2) % 6]}"/><rect x="${60 + i * 60}" y="${y + 62}" width="46" height="18" fill="#FBF5EA" opacity=".8"/>`;
  }
  // window with PRECISA-SE sign blinking
  const on = Math.floor(t * 2) % 2 === 0;
  // swinging hanging scale
  const a = Math.sin(t * 1.8) * 8;
  // fruit crates
  const crate = (x, c) => `<g transform="translate(${x} 1150)"><rect x="-90" y="0" width="180" height="110" fill="#B9874F"/><rect x="-90" y="30" width="180" height="10" fill="#9A6C3C"/><rect x="-90" y="70" width="180" height="10" fill="#9A6C3C"/>${[-60, -20, 20, 60, -40, 0, 40].map((fx, j) => `<circle cx="${fx}" cy="${j < 4 ? -12 : -40}" r="24" fill="${c}"/>`).join('')}</g>`;
  return W(`<rect width="1080" height="1920" fill="#F1E4C8"/>
   <rect y="0" width="1080" height="400" fill="#E6D3AE"/>
   ${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 80}" y="1000" width="80" height="80" fill="${i % 2 ? '#2E6FA8' : '#F7F7F7'}"/>`).join('')}
   ${shelves}
   <rect x="650" y="430" width="380" height="460" rx="10" fill="#8A5A3A"/>
   <rect x="670" y="450" width="340" height="420" fill="url(#win)"/>
   <rect x="836" y="450" width="10" height="420" fill="#8A5A3A"/><rect x="670" y="656" width="340" height="10" fill="#8A5A3A"/>
   <g transform="translate(840 760) rotate(${Math.sin(t * 1.3) * 2})"><rect x="-130" y="-50" width="260" height="100" rx="8" fill="${on ? '#FFD45C' : '#F2E3B0'}" stroke="#C8202C" stroke-width="6"/><text x="0" y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#C8202C">PRECISA-SE</text></g>
   <g transform="translate(330 400)"><line x1="0" y1="0" x2="0" y2="40" stroke="#555" stroke-width="5"/><g transform="translate(0 40) rotate(${a})"><circle r="44" fill="#E8E8E8" stroke="#888" stroke-width="6"/><line x1="0" y1="0" x2="${Math.sin(t * 1.8) * 30}" y2="-30" stroke="#C8202C" stroke-width="5"/><line x1="0" y1="44" x2="0" y2="110" stroke="#555" stroke-width="4"/><path d="M-70 110 Q0 170 70 110 Z" fill="#C9B48E"/></g></g>
   <rect y="1080" width="1080" height="840" fill="#C9A27A"/>
   ${crate(170, '#E8732C')}${crate(400, '#C8202C')}${crate(660, '#9BC53D')}${crate(900, '#F2C14E')}
   <rect y="1260" width="1080" height="660" fill="#A97E55"/>
   ${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 140}" y="1260" width="4" height="660" fill="#8A6440"/>`).join('')}`,
    `<linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE0F5"/><stop offset="1" stop-color="#EAF4FA"/></linearGradient>`);
}
