// New backgrounds (2026-12-05 11:00, O Urso responde #16 Parte 1): tabacariaSVG (old Lisbon tabacaria / lottery counter with a glowing jackpot screen, a lottery ball machine with bouncing balls, scratch-card rack and newspaper stand), casteloVideSVG (Castelo de Vide-style whitewashed hillside village at dusk with the castle on top, Christmas light garlands, a fountain and falling snow-like sparkles)
const W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function tabacariaSVG(t = 0) {
  // back wall wood panels
  let panels = ''; for (let i = 0; i < 6; i++) panels += `<rect x="${i * 180 + 8}" y="380" width="164" height="620" rx="8" fill="#7A4B2E" stroke="#5E3720" stroke-width="6"/>`;
  // scratch cards rack (left)
  let cards = ''; const cc = ['#E2365B', '#2FA36B', '#F2B632', '#3D7DD8', '#9B5BD6', '#F07A2B'];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const sw = Math.sin(t * 2 + r + c) * 2; cards += `<g transform="translate(${70 + c * 92} ${430 + r * 120}) rotate(${sw})"><rect width="80" height="104" rx="6" fill="${cc[(r * 3 + c) % 6]}"/><rect x="10" y="40" width="60" height="40" rx="4" fill="#D9D9D9"/><text x="40" y="28" font-family="Inter" font-weight="900" font-size="18" fill="#fff" text-anchor="middle">€€€</text></g>`; }
  // jackpot screen (right top, below subtitle band)
  const glow = 0.6 + 0.4 * Math.sin(t * 5);
  const screen = `<g transform="translate(600 400)"><rect width="420" height="230" rx="18" fill="#0B1530" stroke="#C9A24B" stroke-width="10"/><rect x="16" y="16" width="388" height="198" rx="10" fill="#112452"/>
    <text x="210" y="80" font-family="Inter" font-weight="900" font-size="40" fill="#FFD45C" text-anchor="middle" opacity="${glow}">JACKPOT</text>
    <text x="210" y="168" font-family="Inter" font-weight="900" font-size="84" fill="#fff" text-anchor="middle">130 M€</text>
    ${Array.from({ length: 10 }, (_, i) => `<circle cx="${30 + i * 40}" cy="200" r="6" fill="${(Math.floor(t * 6) + i) % 2 ? '#FFD45C' : '#E2365B'}"/>`).join('')}</g>`;
  // ball machine (right middle)
  let balls = ''; const bc = ['#FFD45C', '#E2365B', '#3D7DD8', '#2FA36B', '#fff', '#F07A2B'];
  for (let i = 0; i < 9; i++) { const a = t * (2 + i * 0.3) + i * 1.7; const x = Math.sin(a) * 60 + Math.sin(a * 1.7) * 20, y = Math.cos(a * 1.3) * 55; balls += `<circle cx="${x}" cy="${y}" r="20" fill="${bc[i % 6]}" stroke="#333" stroke-width="2"/>`; }
  const machine = `<g transform="translate(810 790)"><rect x="-70" y="100" width="140" height="120" rx="10" fill="#C8202C"/><rect x="-20" y="70" width="40" height="40" fill="#8E1520"/><circle r="105" fill="rgba(220,240,255,.35)" stroke="#E8F2FF" stroke-width="8"/>${balls}<ellipse cx="-35" cy="-50" rx="25" ry="14" fill="#fff" opacity=".6"/></g>`;
  // newspaper stand (left lower)
  const papers = `<g transform="translate(60 900)"><rect width="330" height="120" fill="#4A2C18"/>${[0, 1, 2].map(i => `<g transform="translate(${15 + i * 105} ${-20 + Math.sin(t * 3 + i) * 2})"><rect width="95" height="120" fill="#F4F0E6"/><rect x="8" y="10" width="79" height="18" fill="#222"/><rect x="8" y="36" width="60" height="8" fill="#999"/><rect x="8" y="50" width="70" height="8" fill="#999"/><rect x="8" y="66" width="79" height="40" fill="#BFC9D6"/></g>`).join('')}</g>`;
  // counter
  const counter = `<rect y="1000" width="1080" height="120" fill="#5E3720"/><rect y="990" width="1080" height="24" fill="#C9A24B"/>`;
  // floor tiles
  let tiles = ''; for (let r = 0; r < 8; r++) for (let c = 0; c < 9; c++) tiles += `<rect x="${c * 120}" y="${1120 + r * 100}" width="120" height="100" fill="${(r + c) % 2 ? '#E8DCC6' : '#2B2B33'}"/>`;
  // swinging lamp
  const sw = Math.sin(t * 1.6) * 6;
  const lamp = `<g transform="translate(470 360) rotate(${sw})"><line x1="0" y1="-30" x2="0" y2="80" stroke="#333" stroke-width="5"/><path d="M-60 120 L60 120 L30 80 L-30 80 Z" fill="#2E6B4A"/><ellipse cx="0" cy="124" rx="26" ry="10" fill="#FFF2B0"/></g>`;
  return W2(`<rect width="1080" height="1920" fill="#3B2416"/><rect width="1080" height="380" fill="#2A1A10"/>${panels}${cards}${screen}${machine}${papers}${lamp}${counter}${tiles}
   <rect y="1120" width="1080" height="800" fill="url(#tfl)"/>`,
    `<linearGradient id="tfl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>`);
}
function casteloVideSVG(t = 0) {
  // sky dusk
  let stars = ''; for (let i = 0; i < 30; i++) stars += `<circle cx="${(i * 191) % 1080}" cy="${40 + (i * 83) % 330}" r="${2 + (i % 3)}" fill="#fff" opacity="${0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))}"/>`;
  // hill with castle
  const castle = `<path d="M0 760 Q 300 520 540 500 Q 800 520 1080 720 L1080 1000 L0 1000 Z" fill="#5C6B4A"/>
    <g transform="translate(540 440)" fill="#CFC3A8" stroke="#A89B80" stroke-width="4"><rect x="-200" y="40" width="400" height="90"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${-200 + i * 46}" y="22" width="26" height="24"/>`).join('')}<rect x="-60" y="-60" width="120" height="110"/>${[0, 1, 2].map(i => `<rect x="${-60 + i * 44}" y="-80" width="28" height="24"/>`).join('')}<rect x="-14" y="-10" width="28" height="40" fill="#3A3A3A"/></g>
    <g transform="translate(540 360)"><line x1="0" y1="0" x2="0" y2="-70" stroke="#555" stroke-width="5"/><path d="M0 -70 Q ${30 + Math.sin(t * 4) * 8} ${-60 + Math.sin(t * 4) * 4} 60 -55 L60 -30 Q 30 -36 0 -40 Z" fill="#2E8B57"/><path d="M0 -70 L22 -66 L22 -42 L0 -40 Z" fill="#C8202C"/></g>`;
  // white houses rows
  const house = (x, y, w, h, trim, win) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="#F6F3EC"/><path d="M-8 0 L${w / 2} -40 L${w + 8} 0 Z" fill="#C0643E"/><rect width="${w}" height="12" y="${h - 12}" fill="${trim}"/><rect x="${w / 2 - 22}" y="${h - 90}" width="44" height="78" fill="#6B4A32" stroke="${trim}" stroke-width="5"/><rect x="18" y="26" width="38" height="44" fill="${win ? '#FFD86B' : '#3B4A63'}" stroke="${trim}" stroke-width="5"/><rect x="${w - 56}" y="26" width="38" height="44" fill="${!win ? '#FFD86B' : '#3B4A63'}" stroke="${trim}" stroke-width="5"/></g>`;
  const tick = Math.floor(t * 0.8);
  let houses = '';
  [[0, 640, 200, 210, '#E7B83B'], [210, 620, 220, 230, '#2F6DB5'], [440, 650, 200, 200, '#E7B83B'], [650, 615, 210, 235, '#2F6DB5'], [870, 640, 210, 210, '#E7B83B']].forEach((h, i) => houses += house(h[0], h[1], h[2], h[3], h[4], (tick + i) % 2));
  // Christmas garlands between houses
  let garl = ''; for (let g = 0; g < 2; g++) { const y0 = 590 + g * 70; garl += `<path d="M0 ${y0} Q 270 ${y0 + 70} 540 ${y0} Q 810 ${y0 + 70} 1080 ${y0}" fill="none" stroke="#333" stroke-width="3"/>`;
    for (let i = 0; i < 24; i++) { const x = i * 47 + 10; const u = (x % 540) / 540; const y = y0 + 70 * 4 * u * (1 - u) * 0.5 + 6; const col = ['#FFD45C', '#E2365B', '#3DD87A', '#5AB4FF'][(i + g + Math.floor(t * 3)) % 4]; garl += `<circle cx="${x}" cy="${y}" r="9" fill="${col}"/><circle cx="${x}" cy="${y}" r="18" fill="${col}" opacity=".25"/>`; } }
  // street + fountain
  let calc = ''; for (let i = 0; i < 40; i++) calc += `<circle cx="${(i * 131) % 1080}" cy="${1000 + (i * 97) % 900}" r="${10 + (i % 4) * 3}" fill="#B9B0A0"/>`;
  let drops = ''; for (let i = 0; i < 8; i++) { const u = (t * 1.4 + i / 8) % 1; const dx = (i % 2 ? 1 : -1) * u * 90; drops += `<circle cx="${dx}" cy="${-80 + 200 * u * u - 120 * u}" r="6" fill="#9FD3F2"/>`; }
  const fountain = `<g transform="translate(540 960)"><rect x="-120" y="-20" width="240" height="60" rx="10" fill="#D8CCB4"/><rect x="-14" y="-90" width="28" height="80" fill="#CBBFA6"/><circle cy="-96" r="18" fill="#CBBFA6"/>${drops}</g>`;
  let sparks = ''; for (let i = 0; i < 26; i++) { const y = (t * 60 + i * 73) % 1920; sparks += `<circle cx="${(i * 157 + Math.sin(t + i) * 20) % 1080}" cy="${y}" r="4" fill="#fff" opacity=".7"/>`; }
  return W2(`<rect width="1080" height="1920" fill="url(#cvs)"/>${stars}<circle cx="880" cy="140" r="50" fill="#FFF4D6" opacity=".9"/>${castle}${houses}${garl}
   <rect y="860" width="1080" height="1060" fill="#D9D1C2"/>${calc}${fountain}${sparks}`,
    `<linearGradient id="cvs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1D2B5A"/><stop offset=".5" stop-color="#6A4C8C"/><stop offset="1" stop-color="#E88A6B"/></linearGradient>`);
}
