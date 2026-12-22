// Backgrounds for 2026-12-22 11:00 O Urso responde #26 Parte 1
// lareiraSVG: cosy Christmas living room with a stone fireplace and crackling fire, swaying stockings, a cookie tin stuffed with banknotes on the mantel, a blinking Christmas tree and snow falling past a window
// movelariaSVG: Paços de Ferreira-style furniture showroom with a golden throne on a glowing podium, swaying crystal chandeliers, velvet sofas, a gilded mirror with a sweeping shine and a blinking 'MÓVEIS · EXPOSIÇÃO' sign
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function lareiraSVG(t = 0) {
  // wallpaper stripes
  let wall = ''; for (let i = 0; i < 14; i++) wall += `<rect x="${i * 80}" y="0" width="40" height="1320" fill="#7A2E3A" opacity=".18"/>`;
  // window with snow (left)
  let snow = ''; for (let i = 0; i < 26; i++) { const x = 70 + (i * 53) % 260 + Math.sin(t * 1.5 + i) * 8, y = 420 + ((t * 60 + i * 37) % 330); snow += `<circle cx="${x}" cy="${y}" r="${3 + i % 3}" fill="#fff" opacity=".9"/>`; }
  // fire
  const fl = (x, h, c, ph) => { const k = 1 + Math.sin(t * 11 + ph) * 0.12; return `<path d="M${x - 40} 1210 Q ${x - 50} ${1210 - h * 0.5 * k} ${x} ${1210 - h * k} Q ${x + 50} ${1210 - h * 0.5 * k} ${x + 40} 1210 Z" fill="${c}"/>`; };
  const fire = fl(500, 170, '#E8501F', 0) + fl(570, 210, '#F28A1E', 1.3) + fl(640, 160, '#E8501F', 2.1) + fl(545, 120, '#FFD45C', 3) + fl(605, 140, '#FFD45C', 4.2);
  let sparks = ''; for (let i = 0; i < 6; i++) { const p = ((t * 0.8 + i / 6) % 1); sparks += `<circle cx="${560 + Math.sin(i * 2 + t * 3) * 50}" cy="${1150 - p * 200}" r="4" fill="#FFD45C" opacity="${1 - p}"/>`; }
  // stockings
  const sock = (x, c, ph) => `<g transform="translate(${x} 900) rotate(${Math.sin(t * 2 + ph) * 6})"><rect x="-22" y="0" width="44" height="90" fill="${c}"/><path d="M-22 90 h44 v20 q0 30 40 30 v30 h-50 q-34 0 -34 -40 Z" fill="${c}"/><rect x="-26" y="-6" width="52" height="24" rx="6" fill="#FBF5EA"/></g>`;
  // tree (right)
  const bulbs = [[880, 700], [840, 790], [930, 800], [810, 880], [890, 890], [960, 900], [790, 980], [870, 990], [950, 1000], [1000, 1010]];
  const bl = bulbs.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="13" fill="${['#FFD45C', '#E2365B', '#4FC3F7', '#7CD67A'][(i + Math.floor(t * 3)) % 4]}"/>`).join('');
  // cookie tin with notes on the mantel
  const tin = `<g transform="translate(330 820)"><rect x="-80" y="-60" width="160" height="70" rx="10" fill="#2E6DB4"/><rect x="-80" y="-60" width="160" height="14" fill="#1F4E86"/>${[0, 1, 2, 3].map(i => `<rect x="${-66 + i * 30}" y="${-92 + Math.sin(t * 3 + i) * 4}" width="56" height="34" rx="4" fill="#9CCB8A" stroke="#4E8A3E" stroke-width="3" transform="rotate(${-12 + i * 8} ${-38 + i * 30} -75)"/>`).join('')}<circle cx="0" cy="-25" r="16" fill="#FFD45C"/></g>`;
  return W(`<rect width="1080" height="1920" fill="#C9A27A"/>${wall}
   <rect x="40" y="380" width="320" height="400" fill="#203A5E"/>${snow}<rect x="40" y="380" width="320" height="400" fill="none" stroke="#F4E9D8" stroke-width="18"/><line x1="200" y1="380" x2="200" y2="780" stroke="#F4E9D8" stroke-width="10"/><line x1="40" y1="580" x2="360" y2="580" stroke="#F4E9D8" stroke-width="10"/>
   <rect x="240" y="840" width="640" height="420" fill="#A59A8C"/>${Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect x="${250 + c * 106 + (r % 2) * 40}" y="${850 + r * 70}" width="96" height="60" rx="6" fill="#B8AE9F"/>`).join('')).join('')}
   <rect x="400" y="980" width="320" height="280" rx="20" fill="#1A120E"/><circle cx="560" cy="1180" r="200" fill="#F28A1E" opacity="${0.18 + Math.sin(t * 9) * 0.05}"/>${fire}${sparks}<rect x="440" y="1200" width="240" height="26" rx="10" fill="#5A3A22"/>
   <rect x="210" y="830" width="700" height="40" rx="8" fill="#6B4A32"/>${tin}
   ${sock(470, '#C8202C', 0)}${sock(600, '#2E8A57', 1.5)}${sock(730, '#C8202C', 3)}
   <path d="M880 610 L1040 1060 L720 1060 Z" fill="#2E7A44"/><path d="M880 610 L990 900 L770 900 Z" fill="#3A9A54"/><rect x="860" y="1060" width="40" height="60" fill="#6B4A32"/><path d="M880 ${585 + Math.sin(t * 4) * 3} l12 26 l28 2 l-22 18 l8 28 l-26 -16 l-26 16 l8 -28 l-22 -18 l28 -2 Z" fill="#FFD45C"/>${bl}
   <rect y="1260" width="1080" height="660" fill="#7A4E30"/>${Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${1300 + i * 64}" x2="1080" y2="${1300 + i * 64}" stroke="#5F3B23" stroke-width="5"/>`).join('')}
   <ellipse cx="540" cy="1650" rx="440" ry="120" fill="#B33A3A" opacity=".85"/><ellipse cx="540" cy="1650" rx="380" ry="90" fill="none" stroke="#E8C27A" stroke-width="8" stroke-dasharray="20 14"/>`);
}
function movelariaSVG(t = 0) {
  const chand = (x, ph) => { const a = Math.sin(t * 1.6 + ph) * 4; return `<g transform="translate(${x} 0) rotate(${a} 0 0)"><line x1="0" y1="0" x2="0" y2="120" stroke="#C9A64A" stroke-width="5"/><ellipse cx="0" cy="150" rx="90" ry="30" fill="#E7C985"/>${[-70, -35, 0, 35, 70].map((dx, i) => `<line x1="${dx}" y1="160" x2="${dx * 0.8}" y2="${215 + (i % 2) * 20}" stroke="#CFE8F5" stroke-width="4"/><circle cx="${dx * 0.8}" cy="${222 + (i % 2) * 20}" r="9" fill="#EAF6FF" opacity="${0.7 + Math.sin(t * 6 + i + ph) * 0.3}"/>`).join('')}<circle cx="0" cy="150" r="140" fill="#FFF4C8" opacity=".12"/></g>`; };
  const sofa = (x, y, c) => `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="260" height="110" rx="30" fill="${c}"/><rect x="-20" y="50" width="300" height="90" rx="26" fill="${c}"/><rect x="10" y="135" width="16" height="30" fill="#3A2A1E"/><rect x="234" y="135" width="16" height="30" fill="#3A2A1E"/><rect x="20" y="55" width="220" height="40" rx="14" fill="#fff" opacity=".12"/></g>`;
  const on = Math.floor(t * 2) % 2;
  const shine = ((t * 0.5) % 1) * 360 - 60;
  return W(`<rect width="1080" height="1920" fill="#EFE3CF"/>
   ${Array.from({ length: 7 }, (_, i) => `<rect x="${i * 160 + 20}" y="380" width="120" height="840" rx="8" fill="#E5D4B8"/>`).join('')}
   <rect y="0" width="1080" height="370" fill="#E3D2B5"/>${chand(200, 0)}${chand(540, 1)}${chand(880, 2)}
   <g transform="translate(540 440)"><rect x="-300" y="0" width="600" height="80" rx="14" fill="#0B2343"/><text x="0" y="56" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" letter-spacing="6" fill="${on ? '#FFD45C' : '#E7C985'}">MÓVEIS · EXPOSIÇÃO</text>${Array.from({ length: 12 }, (_, i) => `<circle cx="${-280 + i * 51}" cy="-12" r="7" fill="${(i + on) % 2 ? '#FFD45C' : '#fff'}"/>`).join('')}</g>
   <g transform="translate(120 600)"><rect x="0" y="0" width="200" height="300" rx="100" fill="#C9A64A"/><rect x="18" y="18" width="164" height="264" rx="82" fill="#DDEFF7"/><clipPath id="mc"><rect x="18" y="18" width="164" height="264" rx="82"/></clipPath><rect x="${shine * 0.6}" y="0" width="40" height="320" fill="#fff" opacity=".7" transform="skewX(-20)" clip-path="url(#mc)"/></g>
   <g transform="translate(820 650)"><rect x="0" y="0" width="160" height="230" fill="#8A5A3A"/>${[0, 1, 2].map(i => `<rect x="12" y="${14 + i * 72}" width="136" height="60" rx="6" fill="#A06A44"/><circle cx="80" cy="${44 + i * 72}" r="7" fill="#E7C985"/>`).join('')}</g>
   ${sofa(80, 1000, '#7A2E3A')}${sofa(760, 1010, '#2E6A5A')}
   <ellipse cx="540" cy="1160" rx="230" ry="50" fill="#C9A64A"/><ellipse cx="540" cy="1150" rx="230" ry="50" fill="#E7C985"/><ellipse cx="540" cy="1140" rx="260" ry="80" fill="#FFF4C8" opacity="${0.25 + Math.sin(t * 3) * 0.1}"/>
   <g transform="translate(540 1140)"><path d="M-110 0 L-110 -330 Q -110 -420 0 -430 Q 110 -420 110 -330 L110 0 Z" fill="#D9A82E"/><path d="M-80 -40 L-80 -320 Q -80 -390 0 -398 Q 80 -390 80 -320 L80 -40 Z" fill="#B3202C"/><rect x="-150" y="-120" width="300" height="60" rx="24" fill="#D9A82E"/><rect x="-130" y="-60" width="26" height="60" fill="#C9A64A"/><rect x="104" y="-60" width="26" height="60" fill="#C9A64A"/><circle cx="0" cy="-440" r="22" fill="#FFD45C"/>${[[-90, -420], [90, -420], [0, -470]].map(([x, y], i) => `<path d="M${x} ${y - 14} l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z" fill="#fff" opacity="${0.4 + 0.6 * Math.abs(Math.sin(t * 4 + i * 2))}"/>`).join('')}</g>
   <rect y="1220" width="1080" height="700" fill="#D9C7A6"/>${Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => (r + c) % 2 ? `<rect x="${c * 180}" y="${1220 + r * 120}" width="180" height="120" fill="#CDB892"/>` : '').join('')).join('')}`);
}
if (typeof module !== 'undefined') module.exports = { lareiraSVG, movelariaSVG };
