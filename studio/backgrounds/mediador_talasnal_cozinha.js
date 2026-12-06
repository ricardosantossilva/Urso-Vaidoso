// Backgrounds 2026-12-06 11:00 O Urso responde #17 Parte 1 (home insurance)
// mediadorSVG: Lisbon insurance broker office (mediadora de seguros) on a rainy morning
// talasnalSVG: Talasnal schist village, Serra da Lousã, at dusk
// cozinhaSVG: old Lisbon tiled kitchen with a dripping pipe
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function mediadorSVG(t = 0) {
  let rain = '';
  for (let i = 0; i < 40; i++) { const x = 90 + (i * 53) % 560, y = 430 + ((t * 420 + i * 97) % 470); rain += `<line x1="${x}" y1="${y}" x2="${x - 6}" y2="${y + 26}" stroke="#BFD6E8" stroke-width="3" opacity=".7"/>`; }
  const sw = Math.sin(t * 2.2) * 8;
  const bars = [0.35, 0.45, 0.55, 0.62, 0.8, 0.95].map((h, i) => { const hh = h * 150 * (0.9 + 0.1 * Math.sin(t * 3 + i)); return `<rect x="${742 + i * 34}" y="${740 - hh}" width="24" height="${hh}" fill="${i > 3 ? '#E2365B' : '#3C8DCB'}"/>`; }).join('');
  const ang = t * 30;
  return W(`<rect width="1080" height="1920" fill="#E9DCC4"/>
   <rect y="0" width="1080" height="400" fill="#D8C7A8"/>
   <rect x="60" y="410" width="610" height="520" rx="10" fill="#6E8BA3"/>
   <rect x="80" y="430" width="570" height="480" fill="url(#rainsky)"/>
   <g fill="#8EA1B3"><rect x="90" y="640" width="120" height="270"/><rect x="230" y="580" width="140" height="330"/><rect x="390" y="660" width="110" height="250"/><rect x="520" y="600" width="120" height="310"/></g>
   <g fill="#C9D6E0" opacity=".8">${[0, 1, 2, 3, 4].map(r => [0, 1].map(c => `<rect x="${250 + c * 60}" y="${610 + r * 55}" width="34" height="34"/>`).join('')).join('')}</g>
   ${rain}
   <rect x="360" y="430" width="14" height="480" fill="#6E8BA3"/><rect x="80" y="660" width="570" height="14" fill="#6E8BA3"/>
   <g transform="translate(860 430) rotate(${sw})"><line x1="0" y1="-30" x2="0" y2="20" stroke="#5A4630" stroke-width="5"/>
     <path d="M-90 80 Q 0 -10 90 80 Z" fill="#0B2343"/><path d="M-90 80 q 22 -16 45 0 q 22 -16 45 0 q 22 -16 45 0 q 22 -16 45 0" fill="#0B2343"/><line x1="0" y1="80" x2="0" y2="140" stroke="#0B2343" stroke-width="7"/><path d="M0 140 q 0 18 -16 18" stroke="#0B2343" stroke-width="7" fill="none"/></g>
   <rect x="710" y="580" width="260" height="190" rx="12" fill="#1B2430"/><rect x="724" y="594" width="232" height="162" fill="#EAF2F8"/>${bars}
   <text x="840" y="790" font-family="Inter" font-weight="800" font-size="26" fill="#5A4630" text-anchor="middle">ÍNDICE</text>
   <g transform="translate(160 980)"><circle r="58" fill="#FBF5EA" stroke="#5A4630" stroke-width="8"/><line x1="0" y1="0" x2="0" y2="-40" stroke="#0B2343" stroke-width="6" transform="rotate(${ang})"/><line x1="0" y1="0" x2="28" y2="0" stroke="#0B2343" stroke-width="7" transform="rotate(${ang / 12})"/></g>
   <rect x="0" y="1060" width="1080" height="860" fill="#B78A5C"/>
   <rect x="0" y="1060" width="1080" height="40" fill="#8F6740"/>
   <rect x="0" y="1300" width="1080" height="620" fill="#9C7450"/>
   ${Array.from({ length: 8 }, (_, i) => `<line x1="${i * 140}" y1="1300" x2="${i * 140 - 60}" y2="1920" stroke="#86613F" stroke-width="4"/>`).join('')}
   <rect x="760" y="900" width="220" height="160" fill="#F5F1E8"/>${[0, 1, 2, 3].map(i => `<line x1="780" y1="${930 + i * 30}" x2="${950 - (i % 2) * 40}" y2="${930 + i * 30}" stroke="#9FB3C8" stroke-width="6"/>`).join('')}
   <rect x="680" y="380" width="340" height="60" rx="10" fill="#0B2343"/><text x="850" y="422" font-family="Inter" font-weight="900" font-size="34" fill="#FFD45C" text-anchor="middle" letter-spacing="4">SEGUROS</text>`,
    `<linearGradient id="rainsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7F95AA"/><stop offset="1" stop-color="#B4C3D0"/></linearGradient>`);
}

function talasnalSVG(t = 0) {
  const house = (x, y, s, w = 200) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="0" width="${w}" height="170" fill="#7A6250"/>
    ${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${12 + i * 18}" x2="${w}" y2="${12 + i * 18 + (i % 2 ? 4 : -3)}" stroke="#5E4A3C" stroke-width="5"/>`).join('')}
    <path d="M-20 0 L${w / 2} -70 L${w + 20} 0 Z" fill="#4A4F57"/>${Array.from({ length: 6 }, (_, i) => `<line x1="${-10 + i * (w + 20) / 6}" y1="-2" x2="${w / 2}" y2="-66" stroke="#3A3E45" stroke-width="3"/>`).join('')}
    <rect x="${w / 2 - 24}" y="90" width="48" height="80" fill="#3B2A1E"/><rect x="24" y="50" width="40" height="40" fill="${(Math.sin(t * 1.3 + x) > -0.3) ? '#FFC65C' : '#3B2A1E'}"/></g>`;
  let smoke = ''; for (let i = 0; i < 4; i++) { const p = ((t * 0.35 + i / 4) % 1); smoke += `<circle cx="${640 + Math.sin(p * 6) * 14}" cy="${620 - p * 160}" r="${14 + p * 22}" fill="#D9D3DA" opacity="${0.6 * (1 - p)}"/>`; }
  let stars = ''; for (let i = 0; i < 18; i++) stars += `<circle cx="${(i * 211) % 1080}" cy="${400 + (i * 47) % 160}" r="3" fill="#fff" opacity="${0.3 + 0.5 * Math.abs(Math.sin(t * 2 + i))}"/>`;
  const trees = [80, 200, 900, 1000].map((x, i) => `<g transform="translate(${x} ${1040 + (i % 2) * 30}) rotate(${Math.sin(t * 1.5 + i) * 2})"><rect x="-10" y="0" width="20" height="120" fill="#4A3424"/><path d="M0 -180 L60 20 L-60 20 Z" fill="#2E5A3A"/><path d="M0 -240 L48 -60 L-48 -60 Z" fill="#356B44"/></g>`).join('');
  return W(`<rect width="1080" height="1920" fill="url(#dusk)"/>${stars}
   <circle cx="860" cy="520" r="44" fill="#FFF3D6" opacity=".9"/>
   <path d="M0 760 Q 200 560 420 700 Q 640 520 820 660 Q 960 560 1080 640 L1080 1920 L0 1920 Z" fill="#4C5E6E"/>
   <path d="M0 860 Q 260 720 540 820 Q 800 720 1080 800 L1080 1920 L0 1920 Z" fill="#3F5A4A"/>
   ${smoke}
   ${house(120, 790, 0.9)}${house(380, 730, 1.0, 230)}${house(600, 700, 0.85)}${house(760, 820, 0.95, 210)}
   <rect x="630" y="630" width="24" height="70" fill="#5E4A3C"/>
   ${trees}
   <path d="M0 1100 Q 540 1040 1080 1110 L1080 1920 L0 1920 Z" fill="#6B5A4A"/>
   ${Array.from({ length: 26 }, (_, i) => `<ellipse cx="${(i * 97) % 1080}" cy="${1160 + (i * 61) % 700}" rx="${30 + (i % 4) * 8}" ry="14" fill="#5A4A3C"/>`).join('')}`,
    `<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B2F5A"/><stop offset=".45" stop-color="#8A5A8C"/><stop offset=".7" stop-color="#F0A36B"/></linearGradient>`);
}

function cozinhaSVG(t = 0) {
  let tiles = '';
  for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) { const x = c * 120, y = 380 + r * 80; tiles += `<rect x="${x}" y="${y}" width="120" height="80" fill="#F4F7FA" stroke="#C9D6E0" stroke-width="3"/><circle cx="${x + 60}" cy="${y + 40}" r="20" fill="none" stroke="#2F6DB0" stroke-width="5"/><path d="M${x + 60} ${y + 14} v52 M${x + 34} ${y + 40} h52" stroke="#2F6DB0" stroke-width="3"/>`; }
  let drops = ''; for (let i = 0; i < 5; i++) { const p = ((t * 1.2 + i / 5) % 1); drops += `<path d="M${330 + (i % 2) * 6} ${520 + p * 520} q -9 14 0 20 q 9 -6 0 -20 Z" fill="#5DA7CF" opacity="${1 - p * 0.4}"/>`; }
  const pud = 120 + 20 * Math.sin(t * 2);
  const lamp = Math.sin(t * 1.8) * 6;
  return W(`<rect width="1080" height="1920" fill="#F1E6D2"/>
   <rect y="0" width="1080" height="380" fill="#E6D6B8"/>
   ${tiles}
   <rect x="300" y="380" width="56" height="140" fill="#9AA3AD"/><rect x="286" y="500" width="84" height="26" rx="8" fill="#7D8792"/>${drops}
   <g transform="translate(780 380) rotate(${lamp})"><line x1="0" y1="0" x2="0" y2="120" stroke="#333" stroke-width="5"/><path d="M-70 190 Q 0 90 70 190 Z" fill="#2E7D5B"/><circle cx="0" cy="198" r="16" fill="#FFE9A8"/></g>
   <rect x="620" y="620" width="380" height="260" rx="10" fill="#9BC1DE"/><rect x="636" y="636" width="348" height="228" fill="#CFE3F2"/>
   <path d="M636 820 Q 760 760 840 800 Q 920 770 984 790 L984 864 L636 864 Z" fill="#E7B98A"/><rect x="800" y="636" width="12" height="228" fill="#9BC1DE"/>
   <rect x="0" y="1100" width="1080" height="80" fill="#6B4A32"/><rect x="0" y="1180" width="1080" height="140" fill="#8B6446"/>
   ${[0, 1, 2, 3].map(i => `<rect x="${40 + i * 270}" y="1200" width="230" height="100" rx="8" fill="#9C7454" stroke="#6B4A32" stroke-width="4"/><circle cx="${155 + i * 270}" cy="1250" r="8" fill="#D9B26A"/>`).join('')}
   <g transform="translate(860 1060)"><rect x="-60" y="-30" width="120" height="70" rx="12" fill="#C8202C"/><rect x="-70" y="-40" width="140" height="16" rx="8" fill="#A0161F"/>
     ${[0, 1, 2].map(i => { const p = (t * 0.6 + i / 3) % 1; return `<circle cx="${Math.sin(p * 7 + i) * 18}" cy="${-50 - p * 120}" r="${10 + p * 14}" fill="#fff" opacity="${0.5 * (1 - p)}"/>`; }).join('')}</g>
   <rect x="0" y="1320" width="1080" height="600" fill="#EDE3D0"/>
   ${Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => (r + c) % 2 ? `<rect x="${c * 180}" y="${1320 + r * 100}" width="180" height="100" fill="#2B2B2B" opacity=".85"/>` : '').join('')).join('')}
   <ellipse cx="340" cy="1420" rx="${pud}" ry="${pud * 0.22}" fill="#5DA7CF" opacity=".75"/>`);
}
