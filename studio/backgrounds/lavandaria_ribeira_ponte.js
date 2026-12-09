// New backgrounds: lavandariaSVG (self-service laundromat at night), ribeiraSVG (Porto Ribeira quayside at dusk with rabelo boats), ponteSVG (Lisbon suspension bridge over the Tagus at night with car lights)
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function lavandariaSVG(t = 0) {
  // back wall, a row of front-loading washers with spinning drums, a coin machine with blinking MOEDAS, a swinging lamp
  let machines = '';
  for (let i = 0; i < 4; i++) {
    const x = 60 + i * 250, y = 640, a = (t * (160 + i * 40) + i * 50) % 360;
    let clothes = '';
    const cols = ['#E2365B', '#FFD45C', '#4FA3D9', '#7CC07A'];
    for (let j = 0; j < 4; j++) clothes += `<circle cx="${Math.cos((a + j * 90) * Math.PI / 180) * 38}" cy="${Math.sin((a + j * 90) * Math.PI / 180) * 38 + 20}" r="${22 - j * 2}" fill="${cols[(i + j) % 4]}"/>`;
    machines += `<g transform="translate(${x} ${y})"><rect width="220" height="300" rx="18" fill="#F1F4F7" stroke="#B8C4D0" stroke-width="6"/><rect x="16" y="14" width="188" height="44" rx="8" fill="#D9E2EA"/><circle cx="170" cy="36" r="10" fill="${(Math.floor(t * 2 + i) % 2) ? '#2FA36B' : '#9FB3C8'}"/><rect x="30" y="28" width="90" height="16" rx="6" fill="#0B2343"/>
      <g transform="translate(110 180)"><circle r="82" fill="#B8C4D0"/><circle r="68" fill="#9CC6E6"/><g>${clothes}</g><circle r="68" fill="url(#glass)"/></g></g>`;
  }
  const sw = Math.sin(t * 1.6) * 6;
  const blink = (Math.floor(t * 2.5) % 2) ? '#FFD45C' : '#8A6A1E';
  return W(`<rect width="1080" height="1920" fill="#2E4A63"/>
   <rect y="0" width="1080" height="560" fill="#24384C"/>
   ${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 120}" y="0" width="118" height="560" fill="${i % 2 ? '#26405A' : '#2A4560'}"/>`).join('')}
   <rect x="0" y="560" width="1080" height="20" fill="#13263A"/>
   <rect y="580" width="1080" height="440" fill="#3B5A78"/>
   ${machines}
   <rect y="940" width="1080" height="40" fill="#13263A"/>
   <g transform="translate(540 0) rotate(${sw} 0 0)"><line x1="0" y1="0" x2="0" y2="430" stroke="#111" stroke-width="5"/><path d="M-70 470 L70 470 L40 420 L-40 420 Z" fill="#FFD45C"/><ellipse cx="0" cy="474" rx="70" ry="10" fill="#FFF3C4" opacity=".8"/></g>
   <g transform="translate(860 400)"><rect width="150" height="190" rx="14" fill="#C8202C"/><rect x="18" y="18" width="114" height="44" rx="6" fill="#111"/><text x="75" y="50" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${blink}">MOEDAS</text><rect x="60" y="90" width="30" height="8" rx="4" fill="#111"/><rect x="30" y="130" width="90" height="40" rx="6" fill="#8E1520"/></g>
   <rect y="1020" width="1080" height="900" fill="#C9D3DC"/>
   ${Array.from({ length: 12 }, (_, i) => `<rect x="${(i % 6) * 180 + ((Math.floor(i / 6)) % 2) * 90}" y="${1020 + Math.floor(i / 6) * 450}" width="180" height="450" fill="${(i + Math.floor(i / 6)) % 2 ? '#BCC7D1' : '#D4DDE5'}"/>`).join('')}
   <g transform="translate(120 1700)"><rect width="300" height="120" rx="14" fill="#4FA3D9"/><rect x="20" y="-40" width="260" height="60" rx="10" fill="#E2365B" transform="rotate(${Math.sin(t * 2) * 2})"/></g>`,
   `<radialGradient id="glass" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`);
}

function ribeiraSVG(t = 0) {
  // Porto-style Ribeira quayside at dusk: tall narrow colourful houses stacked on the hill, river with bobbing rabelo boats, quay with lamps
  const cols = ['#E8A93A', '#C8503A', '#4F86B8', '#F2D7A8', '#7FB08A', '#D86A8A', '#F3C969', '#9C6BB0'];
  let houses = '';
  for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) {
    const x = i * 122 - 20 + row * 30, h = 260 + ((i * 37 + row * 53) % 120), y = 560 + row * 170 - h + 260;
    const c = cols[(i + row * 3) % 8];
    let win = '';
    for (let k = 0; k < 3; k++) { const lit = ((i * 7 + k * 3 + row + Math.floor(t * 0.7)) % 5) < 2; win += `<rect x="${x + 22}" y="${y + 40 + k * 70}" width="30" height="44" fill="${lit ? '#FFE08A' : '#2B3550'}"/><rect x="${x + 68}" y="${y + 40 + k * 70}" width="30" height="44" fill="${lit ? '#2B3550' : '#FFE08A'}"/>`; }
    houses += `<rect x="${x}" y="${y}" width="120" height="${h + 200}" fill="${c}" stroke="#3A2A2A" stroke-width="3"/><path d="M${x - 6} ${y} L${x + 60} ${y - 40} L${x + 126} ${y} Z" fill="#9E3D2C"/>${win}`;
  }
  let boats = '';
  for (let i = 0; i < 3; i++) {
    const x = 140 + i * 330 + Math.sin(t * 0.6 + i) * 20, y = 1270 + Math.sin(t * 2 + i * 1.7) * 8, r = Math.sin(t * 1.5 + i) * 3;
    boats += `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-120 0 Q0 50 120 0 L100 -20 L-100 -20 Z" fill="#5A3B22"/><rect x="-60" y="-55" width="120" height="35" fill="#7A5332"/><rect x="-80" y="-56" width="12" height="20" fill="#C9B48E"/><rect x="-4" y="-150" width="8" height="100" fill="#3A2A1A"/><path d="M4 -145 L70 -70 L4 -60 Z" fill="#F2E6CF"/></g>`;
  }
  let ripples = '';
  for (let i = 0; i < 14; i++) { const x = ((i * 97 + t * 40) % 1180) - 50; ripples += `<rect x="${x}" y="${1180 + (i % 5) * 50}" width="${60 + (i % 3) * 30}" height="5" rx="3" fill="#E9C88B" opacity=".55"/>`; }
  return W(`<rect width="1080" height="1920" fill="url(#rsky)"/>
   <circle cx="860" cy="150" r="70" fill="#FFD9A0" opacity=".85"/>
   ${houses}
   <rect y="1080" width="1080" height="40" fill="#8C7A66"/>
   ${[100, 380, 660, 940].map(x => `<g transform="translate(${x} 1080)"><rect x="-4" y="-120" width="8" height="120" fill="#1B2430"/><circle cy="-128" r="16" fill="#FFE08A" opacity="${0.7 + Math.sin(t * 3 + x) * 0.3}"/></g>`).join('')}
   <rect y="1120" width="1080" height="320" fill="#2E5E7A"/>${ripples}${boats}
   <rect y="1440" width="1080" height="480" fill="#6E6258"/>
   ${Array.from({ length: 24 }, (_, i) => `<rect x="${(i % 8) * 135 + (Math.floor(i / 8) % 2) * 67}" y="${1440 + Math.floor(i / 8) * 160}" width="132" height="157" fill="${i % 2 ? '#7A6E63' : '#665A50'}"/>`).join('')}`,
   `<linearGradient id="rsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B4A7A"/><stop offset=".6" stop-color="#E88A6A"/><stop offset="1" stop-color="#F6C68A"/></linearGradient>`);
}

function ponteSVG(t = 0) {
  // red suspension bridge over the Tagus at night, car lights crossing, a tall statue on the far hill, stars, reflections
  let stars = ''; for (let i = 0; i < 40; i++) stars += `<circle cx="${(i * 211) % 1080}" cy="${(i * 97) % 560}" r="${1.5 + (i % 3)}" fill="#fff" opacity="${0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))}"/>`;
  let cars = '';
  for (let i = 0; i < 10; i++) { const d = i % 2; const x = d ? 1100 - ((t * 160 + i * 130) % 1200) : ((t * 160 + i * 130) % 1200) - 100; cars += `<circle cx="${x}" cy="${862 + d * 14}" r="6" fill="${d ? '#FFF6C8' : '#FF4A4A'}"/>`; }
  let cables = '';
  for (let x = 0; x <= 1080; x += 40) { const yc = x < 300 ? 820 - (300 - x) * 0.9 : x > 780 ? 820 - (x - 780) * 0.9 : 560 + Math.pow((x - 540) / 240, 2) * 230; cables += `<line x1="${x}" y1="${Math.max(380, yc)}" x2="${x}" y2="850" stroke="#B8322A" stroke-width="3"/>`; }
  return W(`<rect width="1080" height="1920" fill="url(#psky)"/>${stars}
   <path d="M0 1000 Q180 900 360 960 L360 1100 L0 1100 Z" fill="#1A2540"/>
   <g transform="translate(150 905)"><rect x="-8" y="-90" width="16" height="90" fill="#D8CDBD"/><rect x="-40" y="-110" width="80" height="12" fill="#D8CDBD"/><circle cy="-120" r="10" fill="#D8CDBD"/></g>
   <path d="M700 1100 Q860 960 1080 990 L1080 1100 Z" fill="#1A2540"/>
   ${cables}
   <path d="M0 400 Q300 820 300 820" stroke="#C8392F" stroke-width="10" fill="none"/>
   <path d="M300 380 Q540 820 780 380" stroke="#C8392F" stroke-width="10" fill="none"/>
   <path d="M780 820 Q780 820 1080 400" stroke="#C8392F" stroke-width="10" fill="none"/>
   <rect x="280" y="370" width="40" height="560" fill="#C8392F"/><rect x="760" y="370" width="40" height="560" fill="#C8392F"/>
   <rect x="270" y="440" width="60" height="16" fill="#A12A22"/><rect x="750" y="440" width="60" height="16" fill="#A12A22"/>
   <rect y="850" width="1080" height="36" fill="#9E2B23"/>${cars}
   <rect y="1100" width="1080" height="820" fill="#0E1B33"/>
   ${Array.from({ length: 18 }, (_, i) => `<rect x="${((i * 113 + t * 30) % 1180) - 50}" y="${1130 + (i % 6) * 60}" width="${50 + (i % 4) * 25}" height="5" rx="3" fill="${i % 3 ? '#C8392F' : '#FFE08A'}" opacity=".45"/>`).join('')}
   <rect y="1500" width="1080" height="420" fill="#3A3F4F"/>
   ${Array.from({ length: 6 }, (_, i) => `<g transform="translate(${90 + i * 180} 1500)"><rect x="-4" y="-90" width="8" height="90" fill="#1B2430"/><circle cy="-96" r="14" fill="#FFE08A" opacity="${0.6 + Math.sin(t * 2.5 + i) * 0.3}"/></g>`).join('')}`,
   `<linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1530"/><stop offset="1" stop-color="#2C3B6B"/></linearGradient>`);
}
