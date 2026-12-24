// New backgrounds (2026-12-24 11:00, O Urso responde #28 Parte 1):
// consoadaSVG: family Christmas Eve table at home (mesa da consoada) with a steaming bacalhau platter, rabanadas, bolo-rei, flickering candles, a snowy window and a garland
// restauranteSVG: elegant restaurant dining room on Christmas Eve with tall arched windows onto a giant lit Christmas tree in a square, a swaying chandelier, candlelit tables and a tip saucer with the bill
// pontadelgadaSVG: Ponta Delgada-style city gates (Portas da Cidade) at night, three white arches with black basalt trim, a bell tower, swaying palms, Christmas light curtains and stars
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function consoadaSVG(t = 0) {
  let snow = ''; for (let i = 0; i < 26; i++) { const x = 120 + ((i * 97 + Math.sin(t + i) * 12) % 360), y = 470 + ((t * 60 + i * 53) % 330); snow += `<circle cx="${x}" cy="${y}" r="${3 + i % 3}" fill="#fff" opacity=".9"/>`; }
  const candle = (x, y, ph) => { const f = 1 + Math.sin(t * 13 + ph) * 0.15; return `<g transform="translate(${x} ${y})"><rect x="-12" y="-90" width="24" height="90" fill="#F6EEDC"/><ellipse cx="0" cy="-104" rx="${11 * f}" ry="${22 * f}" fill="#FFB938"/><ellipse cx="0" cy="-100" rx="5" ry="11" fill="#FFF3B0"/><circle cx="0" cy="-100" r="${50 * f}" fill="#FFD45C" opacity=".15"/><rect x="-30" y="0" width="60" height="12" rx="6" fill="#C9A240"/></g>`; };
  let bulbs = ''; for (let i = 0; i < 12; i++) { const x = 40 + i * 92, y = 420 + Math.sin(i * 0.9) * 18; const on = (Math.floor(t * 3) + i) % 3 !== 0; bulbs += `<circle cx="${x}" cy="${y}" r="13" fill="${['#E2365B', '#FFD45C', '#3FB37F', '#5DA7FF'][i % 4]}" opacity="${on ? 1 : .35}"/>`; }
  let steam = ''; for (let i = 0; i < 3; i++) { const p = ((t * 0.6 + i / 3) % 1); steam += `<path d="M${470 + i * 50} ${1230 - p * 160} q 20 -30 0 -60 q -20 -30 0 -60" stroke="#fff" stroke-width="8" fill="none" opacity="${0.5 * (1 - p)}"/>`; }
  return W(`<rect width="1080" height="1920" fill="#6E2A2A"/>
   ${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 90}" y="0" width="45" height="1250" fill="#7A3131"/>`).join('')}
   <path d="M0 400 Q 270 470 540 410 T 1080 400" stroke="#2E6B3A" stroke-width="34" fill="none"/>${bulbs}
   <g transform="translate(90 440)"><rect width="420" height="400" fill="#1E3557"/>${snow}<rect x="-14" y="-14" width="448" height="428" fill="none" stroke="#F2E6CF" stroke-width="28"/><rect x="200" y="0" width="20" height="400" fill="#F2E6CF"/><rect x="0" y="190" width="420" height="20" fill="#F2E6CF"/></g>
   <g transform="translate(830 520)"><circle r="120" fill="none" stroke="#2E6B3A" stroke-width="36"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${Math.cos(i) * 120}" cy="${Math.sin(i) * 120}" r="14" fill="#C8202C"/>`).join('')}<path d="M-30 110 l30 40 l30 -40" fill="#C8202C"/></g>
   <rect y="1150" width="1080" height="770" fill="#F7F1E6"/><rect y="1150" width="1080" height="40" fill="#C8202C"/><rect y="1190" width="1080" height="10" fill="#9C1620"/>
   ${candle(150, 1210, 0)}${candle(930, 1210, 2)}
   ${steam}
   <g transform="translate(540 1270)"><ellipse rx="230" ry="60" fill="#FFFFFF" stroke="#2C5F9E" stroke-width="10"/><ellipse rx="190" ry="44" fill="#EADBB8"/>${[-120, -40, 40, 120].map(x => `<rect x="${x - 34}" y="-28" width="68" height="42" rx="10" fill="#F4E3BF" stroke="#D9C291" stroke-width="4"/>`).join('')}${[-150, -70, 10, 90, 160].map((x, i) => `<ellipse cx="${x}" cy="${20 + (i % 2) * 6}" rx="30" ry="14" fill="#3F8A44"/>`).join('')}<circle cx="-170" cy="-10" r="18" fill="#F2D27A"/><circle cx="175" cy="-8" r="18" fill="#F2D27A"/></g>
   <g transform="translate(250 1400)"><ellipse rx="110" ry="26" fill="#E6E0D6"/>${[-50, 0, 50].map(x => `<rect x="${x - 34}" y="-38" width="68" height="30" rx="8" fill="#C98B3F"/><rect x="${x - 30}" y="-40" width="60" height="6" fill="#F3E3C0"/>`).join('')}</g>
   <g transform="translate(830 1400)"><ellipse rx="120" ry="28" fill="#E6E0D6"/><ellipse cx="0" cy="-30" rx="92" ry="38" fill="#D99A4E"/><ellipse cx="0" cy="-40" rx="45" ry="16" fill="#F7F1E6"/>${[-60, -20, 25, 62].map((x, i) => `<circle cx="${x}" cy="${-52 + (i % 2) * 10}" r="11" fill="${['#C8202C', '#3FB37F', '#FFD45C', '#E2365B'][i]}"/>`).join('')}</g>
   ${[0, 1, 2, 3].map(i => `<circle cx="${120 + i * 280}" cy="1700" r="${60}" fill="#EFE7D8"/><circle cx="${120 + i * 280}" cy="1700" r="40" fill="#F7F1E6" stroke="#D8CDBD" stroke-width="3"/>`).join('')}`);
}

function restauranteSVG(t = 0) {
  const sw = Math.sin(t * 1.4) * 4;
  let lights = ''; for (let i = 0; i < 40; i++) { const lv = Math.floor(i / 8), x = 540 + ((i % 8) - 3.5) * (30 + lv * 22), y = 380 + lv * 85; const on = (Math.floor(t * 4) + i) % 4 !== 0; lights += `<circle cx="${x}" cy="${y}" r="7" fill="${['#FFD45C', '#FFFFFF', '#E2365B'][i % 3]}" opacity="${on ? 1 : .3}"/>`; }
  const arch = (x) => `<g transform="translate(${x} 260)"><path d="M0 560 V120 A140 140 0 0 1 280 120 V560 Z" fill="#14264A" opacity=".18"/><path d="M0 560 V120 A140 140 0 0 1 280 120 V560" fill="none" stroke="#E9D9B5" stroke-width="22"/><line x1="140" y1="0" x2="140" y2="560" stroke="#E9D9B5" stroke-width="8"/><line x1="0" y1="300" x2="280" y2="300" stroke="#E9D9B5" stroke-width="8"/></g>`;
  const table = (x, y, s) => { const f = 1 + Math.sin(t * 11 + x) * 0.12; return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="190" ry="46" fill="#FFFFFF"/><path d="M-190 0 L-170 170 L170 170 L190 0 Z" fill="#F4F1EA"/><rect x="-6" y="-70" width="12" height="60" fill="#F6EEDC"/><ellipse cx="0" cy="-82" rx="${8 * f}" ry="${16 * f}" fill="#FFB938"/><circle cx="-90" cy="-8" r="26" fill="#EDE6D8" stroke="#C9A240" stroke-width="4"/><circle cx="90" cy="-8" r="26" fill="#EDE6D8" stroke="#C9A240" stroke-width="4"/></g>`; };
  return W(`<rect width="1080" height="1920" fill="#3A1E2E"/>
   <rect width="1080" height="900" fill="#4A2638"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 120}" y="0" width="8" height="900" fill="#5A3046"/>`).join('')}
   <g><rect x="60" y="380" width="960" height="440" fill="#0E1A36"/>
   <g opacity=".95"><path d="M540 300 L700 800 L380 800 Z" fill="#1F6B3A"/><path d="M540 300 L640 560 L440 560 Z" fill="#2A8048"/>${lights}<polygon points="540,262 551,290 580,290 556,306 566,334 540,317 514,334 524,306 500,290 529,290" fill="#FFD45C" transform="rotate(${Math.sin(t) * 6} 540 300)"/></g>
   ${arch(60)}${arch(400)}${arch(740)}</g>
   <g transform="translate(540 0) rotate(${sw})"><line x1="0" y1="0" x2="0" y2="150" stroke="#C9A240" stroke-width="6"/><ellipse cx="0" cy="170" rx="120" ry="30" fill="#C9A240"/>${[-100, -60, -20, 20, 60, 100].map((x, i) => `<line x1="${x}" y1="170" x2="${x}" y2="220" stroke="#C9A240" stroke-width="4"/><path d="M${x} 210 l-8 14 l8 18 l8 -18 Z" fill="#FFF6D8" opacity="${0.7 + 0.3 * Math.sin(t * 5 + i)}"/>`).join('')}<circle cx="0" cy="190" r="140" fill="#FFE9A8" opacity=".08"/></g>
   <rect y="900" width="1080" height="1020" fill="#5B2E1E"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 110}" y="900" width="4" height="1020" fill="#4A2416"/>`).join('')}
   ${table(180, 1010, 0.8)}${table(900, 1010, 0.8)}${table(540, 1500, 1.25)}
   <g transform="translate(540 1440)"><ellipse rx="70" ry="20" fill="#C9A240"/><rect x="-34" y="-46" width="68" height="44" rx="4" fill="#FFFFFF" transform="rotate(-8)"/><text x="-26" y="-20" font-family="Inter" font-weight="800" font-size="16" fill="#0A1F3C" transform="rotate(-8)">CONTA</text>${[0, 1, 2].map(i => `<circle cx="${30 + i * 8}" cy="${-4 - i * 5}" r="12" fill="#F2C94C" stroke="#B8902A" stroke-width="3"/>`).join('')}</g>`);
}

function pontadelgadaSVG(t = 0) {
  let stars = ''; for (let i = 0; i < 40; i++) { const x = (i * 211) % 1080, y = 40 + (i * 137) % 420; stars += `<circle cx="${x}" cy="${y}" r="${1.5 + (i % 3)}" fill="#fff" opacity="${0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))}"/>`; }
  let curtain = ''; for (let c = 0; c < 18; c++) { const x = 160 + c * 44; for (let r = 0; r < 7; r++) { const on = (Math.floor(t * 5) + c + r) % 5 !== 0; curtain += `<circle cx="${x}" cy="${560 + r * 46 + (c % 2) * 20}" r="7" fill="#FFE9A8" opacity="${on ? 0.95 : 0.25}"/>`; } curtain += `<line x1="${x}" y1="540" x2="${x}" y2="900" stroke="#FFE9A8" stroke-width="1.5" opacity=".35"/>`; }
  const palm = (x, ph) => { const a = Math.sin(t * 1.3 + ph) * 6; return `<g transform="translate(${x} 1150)"><path d="M0 0 Q -14 -200 6 -420" stroke="#5B4632" stroke-width="26" fill="none"/><g transform="translate(6 -420) rotate(${a})">${[-150, -110, -60, -20, 20, 60, 110, 150].map(r => `<path d="M0 0 Q 70 -30 150 30" stroke="#2F7A44" stroke-width="20" fill="none" stroke-linecap="round" transform="rotate(${r})"/>`).join('')}</g></g>`; };
  const archG = (x, w, h) => `<path d="M${x} 1150 V${1150 - h + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${1150 - h + w / 2} V1150 Z" fill="#0E1A36"/><path d="M${x} 1150 V${1150 - h + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${1150 - h + w / 2} V1150" fill="none" stroke="#2B2B2E" stroke-width="22"/>`;
  return W(`<rect width="1080" height="1920" fill="url(#pdsk)"/>${stars}<circle cx="880" cy="170" r="54" fill="#FFF6D8"/><circle cx="902" cy="152" r="50" fill="#14264A"/>
   <g transform="translate(540 420)"><rect x="-60" y="0" width="120" height="260" fill="#F2EEE6"/><rect x="-70" y="-10" width="140" height="22" fill="#2B2B2E"/><path d="M-60 -10 L0 -110 L60 -10 Z" fill="#F2EEE6"/><rect x="-26" y="40" width="52" height="70" rx="26" fill="#1E2A40"/><circle cx="0" cy="170" r="34" fill="#FFF6D8"/><line x1="0" y1="170" x2="${Math.sin(t) * 24}" y2="${170 - Math.cos(t) * 24}" stroke="#2B2B2E" stroke-width="5"/><rect x="-4" y="-150" width="8" height="44" fill="#C9A240"/></g>
   <rect x="120" y="680" width="840" height="470" fill="#F4F1EA"/><rect x="110" y="660" width="860" height="34" fill="#2B2B2E"/>
   ${archG(180, 180, 380)}${archG(410, 260, 440)}${archG(720, 180, 380)}
   ${[150, 930].map(x => `<rect x="${x - 14}" y="694" width="28" height="456" fill="#2B2B2E"/>`).join('')}
   ${curtain}
   <path d="M330 640 L420 600 L510 640 L540 600 L570 640 L660 600 L750 640" stroke="#2B2B2E" stroke-width="10" fill="none"/>
   ${palm(60, 0)}${palm(1010, 1.7)}
   <rect y="1150" width="1080" height="770" fill="#3A3A40"/>${Array.from({ length: 60 }, (_, i) => `<rect x="${(i % 10) * 108 + ((Math.floor(i / 10)) % 2) * 54}" y="${1170 + Math.floor(i / 10) * 120}" width="54" height="60" fill="${(i + Math.floor(i / 10)) % 2 ? '#E9E4DA' : '#2B2B2E'}" opacity=".85"/>`).join('')}
   ${[220, 860].map((x, i) => `<g transform="translate(${x} 1150)"><rect x="-6" y="-260" width="12" height="260" fill="#1E1E22"/><circle cx="0" cy="-270" r="22" fill="#FFE9A8" opacity="${0.85 + 0.15 * Math.sin(t * 6 + i)}"/><circle cx="0" cy="-270" r="70" fill="#FFE9A8" opacity=".15"/></g>`).join('')}`,
   `<linearGradient id="pdsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A1430"/><stop offset=".6" stop-color="#22305E"/><stop offset="1" stop-color="#3B3F6E"/></linearGradient>`);
}
