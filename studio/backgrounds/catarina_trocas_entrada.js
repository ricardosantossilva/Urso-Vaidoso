// New backgrounds (2026-12-26 11:00, O Urso responde #30 Parte 1):
// catarinaSVG: Porto Rua de Santa Catarina-style pedestrian shopping street on the morning after Christmas, blue azulejo chapel facade, swinging SALDOS banners, shoppers' bags drifting, sun
// trocasSVG: boutique exchange counter (balcão de trocas) with a blinking 'TROCAS E DEVOLUÇÕES' sign, a ticket queue display, a swaying clothes rail, folded jumpers, a till
// entradaSVG: apartment building entrance hall with a pile of delivery parcels, letterboxes, a glass door onto the street with a delivery van passing, a blinking doorbell light
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function catarinaSVG(t = 0) {
  // azulejo chapel facade on the left, shop fronts on the right, granite paving
  let tiles = '';
  for (let r = 0; r < 14; r++) for (let c = 0; c < 6; c++) {
    const x = 20 + c * 56, y = 520 + r * 56;
    tiles += `<rect x="${x}" y="${y}" width="54" height="54" fill="#F4F7FB"/><circle cx="${x + 27}" cy="${y + 27}" r="16" fill="none" stroke="#2C5AA0" stroke-width="5"/><path d="M${x} ${y + 27} h54 M${x + 27} ${y} v54" stroke="#6E93C8" stroke-width="2"/>`;
  }
  const banner = (x, y, ph) => { const a = Math.sin(t * 2.2 + ph) * 5; return `<g transform="translate(${x} ${y}) rotate(${a})"><line x1="0" y1="-40" x2="0" y2="0" stroke="#333" stroke-width="4"/><rect x="-110" y="0" width="220" height="110" rx="8" fill="#C8202C"/><text x="0" y="56" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#fff">SALDOS</text><text x="0" y="96" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#FFD45C">-50%</text></g>`; };
  const shop = (x, y, w, c, name) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="420" fill="${c}"/><rect x="20" y="70" width="${w - 40}" height="260" fill="#DDEFF8" opacity=".85"/><rect x="20" y="20" width="${w - 40}" height="40" fill="#0B2343"/><text x="${w / 2}" y="50" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#fff">${name}</text><rect x="${w / 2 - 40}" y="250" width="80" height="170" fill="#5A3A28"/></g>`;
  let people = '';
  for (let i = 0; i < 4; i++) { const x = ((t * 40 + i * 290) % 1300) - 110, y = 1240 + (i % 2) * 30;
    people += `<g transform="translate(${x} ${y})" opacity=".55"><circle cy="-120" r="22" fill="#4A3A30"/><rect x="-24" y="-96" width="48" height="90" rx="14" fill="${['#2C5AA0', '#7A2E3A', '#2FA36B', '#E8A93A'][i]}"/><rect x="24" y="-60" width="30" height="36" rx="4" fill="#F3C969"/><rect x="-18" y="-8" width="12" height="60" fill="#333"/><rect x="6" y="-8" width="12" height="60" fill="#333"/></g>`; }
  const sx = 860 + Math.sin(t * 0.4) * 8;
  return W(`<rect width="1080" height="1920" fill="url(#csk)"/>
   <circle cx="${sx}" cy="140" r="70" fill="#FFE07A" opacity=".9"/>
   <rect x="0" y="420" width="370" height="900" fill="#E9E2D4"/><path d="M0 420 L185 300 L370 420 Z" fill="#E9E2D4"/><rect x="170" y="250" width="30" height="80" fill="#D8CDBD"/><rect x="160" y="270" width="50" height="12" fill="#D8CDBD"/>
   ${tiles}<rect x="120" y="1120" width="130" height="200" rx="60" fill="#4A2E20"/>
   ${shop(390, 900, 330, '#F3C969', 'MODA')}${shop(730, 900, 350, '#E7A9A0', 'SAPATARIA')}
   <rect x="380" y="420" width="700" height="480" fill="#EFD9B8"/>${[440, 600, 760, 920].map(x => `<rect x="${x}" y="480" width="110" height="160" fill="#9CC6E0"/><rect x="${x - 10}" y="640" width="130" height="14" fill="#333"/>`).join('')}
   ${banner(560, 760, 0)}${banner(900, 760, 1.4)}
   <rect y="1320" width="1080" height="600" fill="#BDB6AA"/>${Array.from({ length: 40 }, (_, i) => `<rect x="${(i * 97) % 1080}" y="${1340 + ((i * 53) % 560)}" width="60" height="30" fill="none" stroke="#A39C90" stroke-width="3"/>`).join('')}
   ${people}`,
   `<linearGradient id="csk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CC8EE"/><stop offset="1" stop-color="#F4E7D0"/></linearGradient>`);
}

function trocasSVG(t = 0) {
  const on = Math.floor(t * 2) % 2 === 0;
  const tk = 40 + Math.floor(t / 2.5) % 60;
  let rail = '';
  const sw = Math.sin(t * 1.8) * 3;
  ['#C8202C', '#2C5AA0', '#2FA36B', '#E8A93A', '#7A2E3A', '#F4F7FB'].forEach((c, i) => {
    rail += `<g transform="translate(${90 + i * 70} 560) rotate(${sw * (i % 2 ? 1 : -1)})"><path d="M0 0 v20" stroke="#555" stroke-width="4"/><path d="M-30 20 L30 20 L40 60 L28 60 L28 200 L-28 200 L-28 60 L-40 60 Z" fill="${c}"/></g>`; });
  return W(`<rect width="1080" height="1920" fill="#F2E6D6"/>
   <rect y="0" width="1080" height="120" fill="#0B2343"/>
   <g transform="translate(700 130)"><rect x="-330" y="0" width="660" height="62" rx="14" fill="${on ? '#C8202C' : '#9E1820'}"/><text x="0" y="45" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">TROCAS E DEVOLUÇÕES</text></g>
   <g transform="translate(870 470)"><rect x="-110" y="-50" width="220" height="110" rx="14" fill="#1B2430"/><text x="0" y="-12" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#9FB3C8">SENHA</text><text x="0" y="42" text-anchor="middle" font-family="Inter" font-weight="900" font-size="54" fill="#FF5A5A">A${tk}</text></g>
   <rect x="60" y="550" width="460" height="10" rx="5" fill="#777"/>${rail}
   <rect x="0" y="820" width="1080" height="120" fill="#D9C4A6"/>
   ${[0, 1, 2].map(i => `<g transform="translate(${640 + i * 120} 760)">${[0, 1, 2].map(j => `<rect x="0" y="${-j * 28}" width="100" height="26" rx="6" fill="${['#C8202C', '#2C5AA0', '#E8A93A'][(i + j) % 3]}"/>`).join('')}</g>`).join('')}
   <rect y="940" width="1080" height="380" fill="#E9DCC8"/>
   <rect x="0" y="1120" width="1080" height="200" fill="#8A5A3C"/><rect x="0" y="1110" width="1080" height="20" fill="#A87050"/>
   <g transform="translate(860 1040)"><rect x="-80" y="-10" width="160" height="80" rx="10" fill="#1B2430"/><rect x="-60" y="0" width="120" height="40" fill="#7FD3A8"/><rect x="-50" y="${-40 - (t * 20 % 40)}" width="100" height="${40 + (t * 20 % 40)}" fill="#fff"/></g>
   <rect y="1320" width="1080" height="600" fill="#CDB89A"/>${Array.from({ length: 8 }, (_, i) => `<line x1="${i * 140}" y1="1320" x2="${i * 140 - 200}" y2="1920" stroke="#B9A385" stroke-width="4"/>`).join('')}`);
}

function entradaSVG(t = 0) {
  const vx = ((t * 160) % 1700) - 500;
  const bell = Math.floor(t * 1.5) % 2 === 0;
  const box = (x, y, w, h, c) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="${c}"/><rect x="${w / 2 - 8}" width="16" height="${h}" fill="#C9A86A" opacity=".7"/><rect x="10" y="10" width="${w * 0.4}" height="${h * 0.25}" fill="#fff"/></g>`;
  let letter = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) letter += `<rect x="${640 + c * 90}" y="${440 + r * 80}" width="80" height="70" rx="6" fill="#B8862E"/><rect x="${655 + c * 90}" y="${450 + r * 80}" width="50" height="10" fill="#4A3A20"/>`;
  return W(`<rect width="1080" height="1920" fill="#E4E9EE"/>
   <rect x="0" y="0" width="1080" height="200" fill="#CFD6DE"/>
   <rect x="80" y="300" width="460" height="840" fill="#4A5A6A"/><rect x="100" y="320" width="420" height="800" fill="url(#st)"/>
   <rect x="100" y="820" width="420" height="300" fill="#9C9C9C"/>
   <g transform="translate(${vx} 730)"><rect x="0" y="0" width="300" height="130" rx="16" fill="#F4F7FB"/><rect x="200" y="20" width="90" height="60" rx="8" fill="#9CC6E0"/><rect x="20" y="30" width="150" height="40" fill="#E8A93A"/><text x="95" y="60" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#0B2343">ENTREGAS</text><circle cx="70" cy="135" r="24" fill="#222"/><circle cx="240" cy="135" r="24" fill="#222"/></g>
   <rect x="100" y="320" width="420" height="800" fill="none" stroke="#2E3A46" stroke-width="16"/><rect x="300" y="320" width="16" height="800" fill="#2E3A46"/>
   <rect x="480" y="680" width="20" height="90" rx="8" fill="#C9A86A"/>
   <circle cx="580" cy="640" r="16" fill="${bell ? '#FFD45C' : '#8A7A40'}"/>
   ${letter}
   <rect y="1140" width="1080" height="780" fill="#B7A48A"/>${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${1160 + i * 90}" x2="1080" y2="${1160 + i * 90}" stroke="#A38F74" stroke-width="3"/>`).join('')}
   ${box(640, 1000, 220, 140, '#C8935A')}${box(700, 880, 160, 120, '#B6814A')}${box(860, 1040, 180, 100, '#D3A26A')}${box(760, 800, 90, 80, '#C8935A')}`,
   `<linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8D4F0"/><stop offset="1" stop-color="#E6F2FA"/></linearGradient>`);
}
