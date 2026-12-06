// Backgrounds 2026-12-06 19:00 O Urso responde #17 Parte 2 (home underinsurance)
// peritoSVG: insurance claims assessor's office (peritagem) with a 'PARTICIPAÇÃO DE SINISTRO' form, scales and a rainy window
// viladocondeSVG: Vila do Conde-style riverside at sunset with a long arched aqueduct on the hill, a hilltop convent and a replica caravel bobbing on the Ave
// cozinhaSVG: reused from Parte 1 (old Lisbon tiled kitchen with a dripping pipe) for the recap
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function peritoSVG(t = 0) {
  let rain = '';
  for (let i = 0; i < 30; i++) { const x = 640 + (i * 41) % 360, y = 420 + ((t * 380 + i * 89) % 380); rain += `<line x1="${x}" y1="${y}" x2="${x - 5}" y2="${y + 22}" stroke="#CFE0EE" stroke-width="3" opacity=".7"/>`; }
  const tilt = Math.sin(t * 1.6) * 7;
  const lamp = Math.sin(t * 2) * 5;
  return W(`<rect width="1080" height="1920" fill="#DCE3E8"/>
   <rect y="0" width="1080" height="390" fill="#C9D3DA"/>
   <rect x="620" y="400" width="400" height="420" rx="10" fill="#5B6E80"/><rect x="638" y="418" width="364" height="384" fill="#8A9DB0"/>
   <g fill="#6E8296"><rect x="650" y="600" width="90" height="202"/><rect x="760" y="560" width="110" height="242"/><rect x="890" y="620" width="100" height="182"/></g>${rain}
   <rect x="812" y="418" width="12" height="384" fill="#5B6E80"/>
   <rect x="60" y="400" width="500" height="430" rx="8" fill="#7A5A3C"/>
   ${[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${80 + c * 94}" y="${420 + r * 135}" width="80" height="115" fill="${['#C8202C', '#2F6DB0', '#2E7D5B', '#D9A441', '#6B4A8C'][(r + c) % 5]}" opacity=".85"/><rect x="${92 + c * 94}" y="${450 + r * 135}" width="56" height="12" fill="#FBF5EA"/>`).join('')).join('')}
   <text x="310" y="870" font-family="Inter" font-weight="900" font-size="30" fill="#5B6E80" text-anchor="middle" letter-spacing="3">PROCESSOS 2026</text>
   <g transform="translate(150 960)"><rect x="-6" y="-10" width="12" height="110" fill="#8C6B2E"/><rect x="-60" y="100" width="120" height="16" rx="6" fill="#8C6B2E"/>
     <g transform="rotate(${tilt})"><rect x="-110" y="-16" width="220" height="10" rx="5" fill="#B88A2E"/>
     <path d="M-110 -6 L-140 60 L-80 60 Z" fill="none" stroke="#B88A2E" stroke-width="4"/><path d="M-150 60 Q -110 90 -70 60 Z" fill="#D9B26A"/>
     <path d="M110 -6 L80 60 L140 60 Z" fill="none" stroke="#B88A2E" stroke-width="4"/><path d="M70 60 Q 110 90 150 60 Z" fill="#D9B26A"/></g></g>
   <g transform="translate(900 380) rotate(${lamp})"><line x1="0" y1="0" x2="0" y2="80" stroke="#333" stroke-width="5"/><path d="M-60 140 Q 0 60 60 140 Z" fill="#0B2343"/><circle cx="0" cy="146" r="14" fill="#FFE9A8"/></g>
   <rect x="0" y="1080" width="1080" height="70" fill="#5A4630"/><rect x="0" y="1150" width="1080" height="770" fill="#6B5440"/>
   <g transform="translate(700 860) rotate(4)"><rect width="300" height="220" fill="#FFFFFF" stroke="#9FB3C8" stroke-width="4"/><rect width="300" height="44" fill="#C8202C"/>
     <text x="150" y="30" font-family="Inter" font-weight="900" font-size="22" fill="#fff" text-anchor="middle">PARTICIPAÇÃO</text>
     <text x="150" y="76" font-family="Inter" font-weight="800" font-size="22" fill="#0B2343" text-anchor="middle">DE SINISTRO</text>
     ${[0, 1, 2, 3].map(i => `<line x1="24" y1="${110 + i * 26}" x2="${270 - (i % 2) * 50}" y2="${110 + i * 26}" stroke="#9FB3C8" stroke-width="5"/>`).join('')}</g>
   <g transform="translate(420 960)"><rect width="150" height="110" rx="12" fill="#2B2F38"/><rect x="14" y="12" width="122" height="30" fill="#BFE3A8"/>
     <text x="128" y="36" font-family="Inter" font-weight="800" font-size="22" fill="#24402A" text-anchor="end">${(Math.floor(t * 3) % 2) ? '50%' : '÷ 2'}</text>
     ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${14 + c * 32}" y="${52 + r * 18}" width="26" height="13" rx="3" fill="#9AA3AD"/>`).join('')).join('')}</g>`);
}

function viladocondeSVG(t = 0) {
  const sunY = 660 + Math.sin(t * 0.4) * 6;
  let arches = ''; for (let i = 0; i < 22; i++) { const x = -20 + i * 54; arches += `<rect x="${x}" y="740" width="54" height="120" fill="#C9A77A"/><path d="M${x + 8} 860 L${x + 8} 790 Q ${x + 27} 765 ${x + 46} 790 L${x + 46} 860 Z" fill="#E9A06E"/>`; }
  let birds = ''; for (let i = 0; i < 4; i++) { const x = (t * 60 + i * 260) % 1180 - 60, y = 470 + i * 30 + Math.sin(t * 3 + i) * 10; birds += `<path d="M${x} ${y} q 12 -12 24 0 q 12 -12 24 0" stroke="#3A2A3A" stroke-width="4" fill="none"/>`; }
  const bob = Math.sin(t * 1.8) * 8, rock = Math.sin(t * 1.5) * 2.5;
  let rip = ''; for (let i = 0; i < 12; i++) { const y = 1130 + i * 60, o = ((t * 40 + i * 70) % 200); rip += `<line x1="${(i * 173 + o) % 1080}" y1="${y}" x2="${(i * 173 + o) % 1080 + 90}" y2="${y}" stroke="#FFD9A0" stroke-width="5" opacity=".55"/>`; }
  return W(`<rect width="1080" height="1920" fill="url(#vsk)"/>
   <circle cx="760" cy="${sunY}" r="110" fill="#FFD27A" opacity=".95"/>${birds}
   <path d="M0 760 Q 300 640 600 700 Q 850 640 1080 700 L1080 1000 L0 1000 Z" fill="#7A6A5A"/>
   <g transform="translate(300 560)"><rect x="-140" y="40" width="280" height="140" fill="#EFE3CC"/><rect x="-170" y="80" width="40" height="100" fill="#EFE3CC"/><rect x="-60" y="-20" width="120" height="70" fill="#E6D6B8"/>
     <path d="M-150 40 L0 -10 L150 40 Z" fill="#B65A3A"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${-120 + i * 42}" y="80" width="20" height="40" fill="#4A3A2A"/>`).join('')}</g>
   ${arches}
   <rect x="0" y="860" width="1080" height="140" fill="#8C7A64"/>
   ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${i * 160}" y="${880 - (i % 3) * 20}" width="140" height="${120 + (i % 3) * 20}" fill="${['#F2E6D0', '#E8C9A0', '#F7F0E2', '#D9B48A'][i % 4]}"/><rect x="${i * 160 + 50}" y="${910 - (i % 3) * 20}" width="36" height="40" fill="${Math.sin(t + i) > 0 ? '#FFC65C' : '#5A4A3A'}"/>`).join('')}
   <rect x="0" y="1000" width="1080" height="920" fill="#3F6E8C"/>${rip}
   <g transform="translate(560 ${1080 + bob}) rotate(${rock})"><path d="M-260 60 Q 0 140 260 40 L230 110 Q 0 170 -230 120 Z" fill="#6B3E22"/><rect x="-200" y="20" width="420" height="40" fill="#8A5530"/>
     <rect x="-6" y="-300" width="12" height="320" fill="#5A3A22"/><rect x="-126" y="-220" width="10" height="240" fill="#5A3A22"/><rect x="120" y="-200" width="10" height="220" fill="#5A3A22"/>
     <path d="M-6 -290 Q -90 -200 -6 -110 Z" fill="#F5EEDC"/><path d="M6 -290 Q 90 -200 6 -110 Z" fill="#F5EEDC"/><path d="M-30 -230 h48 M-6 -254 v48" stroke="#C8202C" stroke-width="10"/>
     <path d="M-121 -210 Q -180 -150 -121 -80 Z" fill="#F5EEDC"/><path d="M125 -190 Q 180 -130 125 -60 Z" fill="#F5EEDC"/>
     <path d="M0 -300 l40 ${-8 + Math.sin(t * 5) * 6} l-40 -14 Z" fill="#C8202C"/></g>`,
    `<linearGradient id="vsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A3F78"/><stop offset=".3" stop-color="#C46A8A"/><stop offset=".5" stop-color="#F7A86B"/></linearGradient>`);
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
