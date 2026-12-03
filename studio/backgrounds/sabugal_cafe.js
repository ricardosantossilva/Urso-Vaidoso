// Backgrounds for 2026-12-03 11:00: sabugalSVG (Sabugal-style castle on a frosty hill at dawn, street thermometer at -1°C, chimney smoke, frost sparkles) and cafeSVG (Porto-style art nouveau café with mirrors, chandeliers, marble tables, steaming cups and a frosted window)
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function sabugalSVG(t = 0) {
  let smoke = ''; for (let i = 0; i < 6; i++) { const k = ((t * 0.35 + i / 6) % 1); smoke += `<circle cx="${250 + Math.sin(k * 6 + i) * 25 + k * 60}" cy="${1010 - k * 260}" r="${18 + k * 40}" fill="#fff" opacity="${0.45 * (1 - k)}"/>`; smoke += `<circle cx="${800 + Math.sin(k * 5 + i) * 20 + k * 50}" cy="${1040 - k * 240}" r="${16 + k * 36}" fill="#fff" opacity="${0.4 * (1 - k)}"/>`; }
  let spark = ''; for (let i = 0; i < 40; i++) { const x = (i * 211) % 1080, y = 1420 + (i * 97) % 480; const o = 0.3 + 0.7 * Math.abs(Math.sin(t * 2.5 + i)); spark += `<path d="M${x} ${y - 8} L${x + 3} ${y} L${x} ${y + 8} L${x - 3} ${y} Z" fill="#fff" opacity="${o}"/>`; }
  let flakes = ''; for (let i = 0; i < 26; i++) { const y = ((t * 60 + i * 83) % 1920), x = (i * 157 + Math.sin(t + i) * 30) % 1080; flakes += `<circle cx="${x}" cy="${y}" r="${3 + i % 3}" fill="#fff" opacity=".8"/>`; }
  const tower = (x, w, h) => `<rect x="${x}" y="${-h}" width="${w}" height="${h}" fill="#A79F92"/>${Array.from({ length: Math.floor(w / 30) }, (_, i) => `<rect x="${x + i * 30 + 4}" y="${-h - 22}" width="20" height="22" fill="#A79F92"/>`).join('')}`;
  const sun = 1150 - Math.min(80, t * 3);
  return W(`<rect width="1080" height="1920" fill="url(#ssk)"/>
   <circle cx="860" cy="${sun - 300}" r="70" fill="#FFE3A3" opacity=".9"/>
   <path d="M0 1050 Q 270 720 540 760 Q 800 790 1080 1000 L1080 1920 L0 1920 Z" fill="#C9D6DE"/>
   <g transform="translate(540 820)">${tower(-260, 520, 170)}${tower(-80, 170, 330)}<rect x="-30" y="-120" width="60" height="120" rx="30" fill="#5A5248"/><rect x="-40" y="-260" width="20" height="40" fill="#5A5248"/><rect x="20" y="-260" width="20" height="40" fill="#5A5248"/>
     <path d="M-260 -170 L260 -170" stroke="#fff" stroke-width="8" opacity=".8"/><path d="M-80 -330 L90 -330" stroke="#fff" stroke-width="8" opacity=".9"/></g>
   <path d="M0 1120 Q 300 1010 560 1060 Q 820 1100 1080 1060 L1080 1920 L0 1920 Z" fill="#E6EEF3"/>
   <g transform="translate(250 1080)"><rect x="-90" y="0" width="180" height="140" fill="#D9CBB2"/><path d="M-110 0 L0 -70 L110 0 Z" fill="#B65A3A"/><path d="M-110 0 L0 -70 L110 0" stroke="#fff" stroke-width="10" fill="none"/><rect x="40" y="-80" width="24" height="60" fill="#8A7A66"/><rect x="-60" y="40" width="40" height="40" fill="#FFD77A"/><rect x="20" y="70" width="40" height="70" fill="#6B4A32"/></g>
   <g transform="translate(800 1110)"><rect x="-80" y="0" width="160" height="120" fill="#CFC3AE"/><path d="M-100 0 L0 -60 L100 0 Z" fill="#B65A3A"/><path d="M-100 0 L0 -60 L100 0" stroke="#fff" stroke-width="10" fill="none"/><rect x="-50" y="-70" width="22" height="50" fill="#8A7A66"/><rect x="20" y="30" width="36" height="36" fill="#FFD77A"/></g>
   ${smoke}
   <rect y="1300" width="1080" height="620" fill="#F2F6F8"/>${spark}
   <g transform="translate(940 1350)"><rect x="-8" y="0" width="16" height="420" fill="#3A4A5A"/><rect x="-110" y="-150" width="220" height="150" rx="14" fill="#16212E"/><text x="0" y="-55" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="78" fill="${Math.floor(t * 1.5) % 2 ? '#7FD3FF' : '#43B6F0'}">-1°C</text><text x="0" y="-12" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="24" fill="#9FB3C8">SABUGAL</text></g>
   ${flakes}`,
   `<linearGradient id="ssk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FA8D1"/><stop offset=".55" stop-color="#F3C9B0"/><stop offset="1" stop-color="#F7E2CF"/></linearGradient>`);
}
function cafeSVG(t = 0) {
  const chand = (x, s) => `<g transform="translate(${x} 0) rotate(${Math.sin(t * 1.3 + x) * 2})"><line x1="0" y1="0" x2="0" y2="${330 * s}" stroke="#7A6A3A" stroke-width="5"/><g transform="translate(0 ${360 * s}) scale(${s})"><path d="M-110 0 Q 0 60 110 0" stroke="#C9A65A" stroke-width="10" fill="none"/>${[-100, -50, 0, 50, 100].map(xx => `<circle cx="${xx}" cy="${xx === 0 ? 30 : 12}" r="16" fill="#FFE7A8" opacity="${0.75 + 0.25 * Math.sin(t * 6 + xx)}"/>`).join('')}<circle r="90" fill="#FFE7A8" opacity=".12"/></g></g>`;
  const mirror = (x) => `<g transform="translate(${x} 470)"><rect x="-130" y="0" width="260" height="420" rx="130" fill="#C9A65A"/><rect x="-112" y="18" width="224" height="390" rx="112" fill="#B7CFD8"/><path d="M-70 60 L40 330" stroke="#fff" stroke-width="18" opacity=".35"/></g>`;
  const cup = (x, y, i) => { let st = ''; for (let k = 0; k < 3; k++) { const f = ((t * 0.7 + k / 3 + i * .2) % 1); st += `<path d="M${x - 10 + k * 10} ${y - 30 - f * 90} q 12 -15 0 -30 q -12 -15 0 -30" stroke="#fff" stroke-width="5" fill="none" opacity="${0.7 * (1 - f)}"/>`; } return `${st}<rect x="${x - 26}" y="${y - 30}" width="52" height="40" rx="10" fill="#fff"/><path d="M${x + 26} ${y - 22} q 18 6 0 22" stroke="#fff" stroke-width="7" fill="none"/><ellipse cx="${x}" cy="${y + 12}" rx="44" ry="10" fill="#EDEDED"/>`; };
  const table = (x, y) => `<g><ellipse cx="${x}" cy="${y}" rx="150" ry="34" fill="#F4F0EA" stroke="#D8D0C2" stroke-width="6"/><rect x="${x - 10}" y="${y + 20}" width="20" height="200" fill="#3A2E24"/><ellipse cx="${x}" cy="${y + 225}" rx="70" ry="14" fill="#3A2E24"/></g>`;
  let frost = ''; for (let i = 0; i < 18; i++) { const a = i * 20; frost += `<line x1="0" y1="0" x2="${Math.cos(a) * 60}" y2="${Math.sin(a) * 60}" stroke="#fff" stroke-width="3" opacity=".7"/>`; }
  let fl = ''; for (let i = 0; i < 10; i++) { const y = 580 + ((t * 40 + i * 37) % 260), x = 450 + (i * 23) % 180; fl += `<circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`; }
  return W(`<rect width="1080" height="1920" fill="#5A2E24"/>
   <rect width="1080" height="420" fill="#4A241C"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 110 + 10}" y="20" width="90" height="380" fill="none" stroke="#C9A65A" stroke-width="4" opacity=".5"/>`).join('')}
   <rect y="420" width="1080" height="560" fill="#6E3B2C"/>
   ${mirror(170)}${mirror(910)}
   <g transform="translate(540 470)"><rect x="-130" y="0" width="260" height="420" rx="20" fill="#C9A65A"/><rect x="-112" y="18" width="224" height="390" rx="12" fill="#2A3E5A"/><g transform="translate(0 110)" opacity=".85">${frost}</g>${fl.replace(/cx="(\d+)/g, (m, x) => `cx="${x - 540}`).replace(/cy="(\d+(\.\d+)?)/g, (m, y) => `cy="${y - 470}`)}<path d="M-112 330 Q 0 300 112 330 L112 408 L-112 408 Z" fill="#fff" opacity=".85"/></g>
   ${chand(300, 1)}${chand(780, 0.9)}
   <rect y="980" width="1080" height="40" fill="#C9A65A"/>
   <rect y="1020" width="1080" height="900" fill="url(#chk)"/>
   ${table(170, 1260)}${table(910, 1240)}${cup(140, 1250, 0)}${cup(930, 1230, 1)}
   <g transform="translate(540 1080)"><rect x="-150" y="-20" width="300" height="200" rx="16" fill="#B8B8B8"/><rect x="-130" y="0" width="260" height="60" rx="10" fill="#7A7A7A"/><circle cx="-70" cy="120" r="22" fill="#2A2A2A"/><circle cx="70" cy="120" r="22" fill="#2A2A2A"/>${cup(0, 170, 2)}</g>`,
   `<pattern id="chk" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#EDE4D3"/><rect width="60" height="60" fill="#3A2E24"/><rect x="60" y="60" width="60" height="60" fill="#3A2E24"/></pattern>`);
}
