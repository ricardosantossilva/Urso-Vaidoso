// New backgrounds (2026-12-26 19:00, O Urso responde #30 Parte 2):
// armazemSVG: online shop returns warehouse (armazém de encomendas) with tall shelves of boxes, a moving conveyor belt of parcels, a blinking 'DEVOLUÇÕES' sign and a hanging lamp swinging
// bordadosSVG: Madeira-style embroidery atelier (casa de bordados) with a big wooden hoop of white linen with blue flower embroidery, a needle moving in and out, a window onto a green hillside and the sea, thread spools and a swaying curtain
const W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function armazemSVG(t = 0) {
  const blink = Math.floor(t * 2) % 2 === 0;
  let shelves = '';
  for (const sx of [40, 760]) for (let r = 0; r < 5; r++) {
    shelves += `<rect x="${sx}" y="${420 + r * 150}" width="280" height="12" fill="#E8A93A"/>`;
    for (let c = 0; c < 3; c++) shelves += `<rect x="${sx + 10 + c * 90}" y="${420 + r * 150 - 70 - ((r + c) % 2) * 20}" width="80" height="${70 + ((r + c) % 2) * 20}" fill="${['#C8935A', '#B6814A', '#D3A26A'][(r + c) % 3]}"/>`;
  }
  let parcels = '';
  for (let i = 0; i < 6; i++) { const x = ((t * 120 + i * 220) % 1320) - 160; parcels += `<g transform="translate(${x} 1060)"><rect width="130" height="90" fill="#C8935A"/><rect x="57" width="16" height="90" fill="#E7C98E"/><rect x="12" y="14" width="44" height="22" fill="#fff"/></g>`; }
  const sw = Math.sin(t * 1.6) * 8;
  return W2(`<rect width="1080" height="1920" fill="#D9DEE4"/>
   <rect width="1080" height="190" fill="#3A4652"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${i * 190 + 20}" y="40" width="150" height="110" fill="#9CC6E0" opacity=".6"/>`).join('')}
   <g transform="translate(540 380) rotate(${sw})"><line x1="0" y1="-190" x2="0" y2="0" stroke="#222" stroke-width="4"/><path d="M-50 0 L50 0 L30 -30 L-30 -30 Z" fill="#2E5A3A"/><ellipse cx="0" cy="4" rx="40" ry="8" fill="#FFF3B0"/></g>
   ${shelves}
   <g transform="translate(360 440)"><rect width="360" height="90" rx="14" fill="#0B2343"/><text x="180" y="62" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${blink ? '#FFD45C' : '#9FB3C8'}">DEVOLUÇÕES</text></g>
   <rect y="1150" width="1080" height="770" fill="#8E9AA6"/>
   <rect y="1150" width="1080" height="40" fill="#2E3A46"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${((i * 80 - t * 120) % 1120 + 1120) % 1120}" cy="1170" r="12" fill="#5A6B7A"/>`).join('')}
   ${parcels}
   ${Array.from({ length: 8 }, (_, i) => `<line x1="${i * 140}" y1="1190" x2="${i * 140 - 200}" y2="1920" stroke="#7C8894" stroke-width="3"/>`).join('')}
   <rect x="430" y="1250" width="220" height="16" fill="#FFD45C"/><rect x="430" y="1290" width="220" height="16" fill="#FFD45C"/>`);
}
function bordadosSVG(t = 0) {
  const nd = Math.sin(t * 6) * 30;
  const cur = Math.sin(t * 1.2) * 14;
  let flowers = '';
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const x = 540 + Math.cos(a) * 150, y = 760 + Math.sin(a) * 110;
    flowers += `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(r => `<ellipse rx="10" ry="22" transform="rotate(${r}) translate(0 -18)" fill="none" stroke="#2C5DA8" stroke-width="4"/>`).join('')}<circle r="6" fill="#2C5DA8"/></g>`; }
  let spools = '';
  ['#2C5DA8', '#C8202C', '#E8A93A', '#2FA36B', '#7A2E3A'].forEach((c, i) => spools += `<g transform="translate(${90 + i * 70} 1080)"><rect x="-22" y="-60" width="44" height="10" fill="#B6814A"/><rect x="-18" y="-50" width="36" height="50" fill="${c}"/><rect x="-22" y="0" width="44" height="10" fill="#B6814A"/></g>`);
  return W2(`<rect width="1080" height="1920" fill="#F3E6CF"/>
   <rect x="620" y="400" width="380" height="440" fill="#8FC8EA"/><rect x="620" y="640" width="380" height="200" fill="#3E7FB8"/>
   <path d="M620 640 Q 720 520 820 600 T 1000 560 L1000 660 L620 660 Z" fill="#4E9A4B"/>${[680, 760, 900].map((x, i) => `<rect x="${x}" y="${600 - i * 10}" width="34" height="26" fill="#fff"/><path d="M${x - 4} ${600 - i * 10} l21 -14 l21 14 Z" fill="#B65A3A"/>`).join('')}
   <ellipse cx="${700 + (t * 20) % 260}" cy="${720}" rx="26" ry="6" fill="#fff" opacity=".7"/>
   <rect x="610" y="390" width="400" height="460" fill="none" stroke="#FBF5EA" stroke-width="20"/><rect x="800" y="390" width="12" height="460" fill="#FBF5EA"/>
   <path d="M600 380 L700 380 Q ${690 + cur} 620 680 870 L600 870 Z" fill="#7A2E3A"/>
   <rect y="1100" width="1080" height="820" fill="#8B5E3C"/><rect y="1100" width="1080" height="30" fill="#6B4A32"/>
   <rect x="520" y="900" width="40" height="220" fill="#6B4A32"/>
   <circle cx="540" cy="760" r="260" fill="#FFFFFF"/><circle cx="540" cy="760" r="260" fill="none" stroke="#C9A86A" stroke-width="26"/><circle cx="540" cy="760" r="236" fill="none" stroke="#B08A50" stroke-width="6"/>
   ${flowers}<path d="M440 760 Q 540 700 640 760" fill="none" stroke="#2C5DA8" stroke-width="4" stroke-dasharray="10 8"/>
   <g transform="translate(600 ${700 + nd})"><line x1="0" y1="-60" x2="0" y2="40" stroke="#888" stroke-width="5"/><path d="M0 -60 Q 60 -120 120 -60" fill="none" stroke="#2C5DA8" stroke-width="3"/></g>
   ${spools}
   <rect x="0" y="380" width="600" height="14" fill="#C9A86A"/><text x="300" y="460" text-anchor="middle" font-family="Lora" font-style="italic" font-weight="700" font-size="48" fill="#7A2E3A">Casa de Bordados</text>`);
}
