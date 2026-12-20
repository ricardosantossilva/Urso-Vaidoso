// Backgrounds for 2026-12-20 19:00 (O Urso responde #24 Parte 2):
// fabricaSVG: ceramic roof-tile factory (fábrica de telha cerâmica) with a glowing arched kiln, a moving conveyor of terracotta tiles, stacked pallets and drifting heat haze
// materiaisSVG: builders' merchant counter (loja de materiais de construção) with shelves of paint cans and tile boxes, sacks of cement, a swinging lamp, a blinking 'MATERIAIS' sign and a till printing a receipt
const W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function fabricaSVG(t = 0) {
  const glow = 0.75 + Math.sin(t * 5) * 0.15;
  let conv = '';
  for (let i = 0; i < 8; i++) { const x = ((i * 170 + t * 120) % 1360) - 140;
    conv += `<path d="M ${x} 1470 L ${x} 1420 Q ${x + 60} 1385 ${x + 120} 1420 L ${x + 120} 1470 Z" fill="${i % 2 ? '#C4623D' : '#B3552F'}"/>`; }
  let haze = '';
  for (let i = 0; i < 4; i++) { const p = (t * 0.35 + i / 4) % 1; haze += `<ellipse cx="${540 + Math.sin(p * 6 + i) * 60}" cy="${900 - p * 400}" rx="${80 + p * 60}" ry="30" fill="#FFB36B" opacity="${0.25 * (1 - p)}"/>`; }
  let pal = '';
  for (let s = 0; s < 2; s++) for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) {
    const x = s ? 820 + c * 70 : 30 + c * 70, y = 1330 - r * 46;
    pal += `<path d="M ${x} ${y + 40} L ${x} ${y + 12} Q ${x + 32} ${y - 6} ${x + 64} ${y + 12} L ${x + 64} ${y + 40} Z" fill="${(r + c) % 2 ? '#C4623D' : '#A9472A'}"/>`; }
  return W2(`<rect width="1080" height="1920" fill="#3A2E2A"/>
   ${[0,1,2,3,4,5].map(i => `<rect x="${i * 190}" y="0" width="12" height="1500" fill="#2A211E"/>`).join('')}
   <rect x="0" y="380" width="1080" height="20" fill="#2A211E"/>
   <path d="M 260 1400 L 260 760 Q 540 520 820 760 L 820 1400 Z" fill="#7A3B26"/>
   <path d="M 330 1400 L 330 800 Q 540 610 750 800 L 750 1400 Z" fill="#1E120D"/>
   <path d="M 360 1400 L 360 820 Q 540 650 720 820 L 720 1400 Z" fill="#FF8A2A" opacity="${glow}"/>
   <path d="M 420 1400 L 420 880 Q 540 760 660 880 L 660 1400 Z" fill="#FFD45C" opacity="${glow * 0.8}"/>
   ${haze}
   <rect x="0" y="1470" width="1080" height="40" fill="#555"/>
   ${[0,1,2,3,4,5,6,7,8,9,10].map(i => `<circle cx="${i * 108 + ((t * 120) % 108)}" cy="1490" r="12" fill="#888"/>`).join('')}
   ${conv}${pal}
   <rect x="0" y="1510" width="1080" height="410" fill="#5B4A40"/>
   <g transform="translate(540 1650)"><rect x="-230" y="-50" width="460" height="100" rx="14" fill="#0B2343"/><text x="0" y="18" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="52" fill="#FFD45C">TELHA CERÂMICA</text></g>`);
}
function materiaisSVG(t = 0) {
  const sw = Math.sin(t * 1.8) * 8, blink = Math.floor(t * 2) % 2;
  let sh = '';
  const cols = ['#C8202C', '#2F6FB5', '#2FA36B', '#F2B33D', '#7A2E3A', '#EDE6D6'];
  for (let r = 0; r < 4; r++) { const y = 620 + r * 190;
    sh += `<rect x="40" y="${y + 150}" width="1000" height="18" fill="#6B4A32"/>`;
    for (let c = 0; c < 9; c++) { const x = 60 + c * 108;
      sh += r % 2 ? `<rect x="${x}" y="${y + 40}" width="92" height="110" rx="6" fill="${cols[(r + c) % 6]}"/><rect x="${x}" y="${y + 70}" width="92" height="30" fill="#fff" opacity=".7"/>`
        : `<rect x="${x}" y="${y + 50}" width="92" height="100" fill="#D9C7A6"/><rect x="${x + 10}" y="${y + 70}" width="72" height="40" fill="${cols[(r + c) % 6]}" opacity=".85"/>`; } }
  let sacks = '';
  for (let i = 0; i < 6; i++) sacks += `<rect x="${40 + (i % 3) * 120}" y="${1440 - Math.floor(i / 3) * 70}" width="110" height="64" rx="16" fill="#BDB6A8"/><text x="${95 + (i % 3) * 120}" y="${1482 - Math.floor(i / 3) * 70}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="20" fill="#555">CIMENTO</text>`;
  const rp = (t * 0.25) % 1;
  return W2(`<rect width="1080" height="1920" fill="#E8DCC4"/>
   <rect x="0" y="380" width="1080" height="200" fill="#0B2343"/>
   <text x="540" y="510" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="96" fill="${blink ? '#FFD45C' : '#F7E7B0'}">MATERIAIS</text>
   ${sh}
   <g transform="translate(860 380) rotate(${sw})"><line x1="0" y1="0" x2="0" y2="160" stroke="#333" stroke-width="5"/><path d="M -60 200 L -30 160 L 30 160 L 60 200 Z" fill="#2FA36B"/><ellipse cx="0" cy="210" rx="50" ry="14" fill="#FFF3B0" opacity=".8"/></g>
   <rect x="0" y="1380" width="1080" height="540" fill="#8C6A4A"/>
   <rect x="0" y="1380" width="1080" height="30" fill="#6B4A32"/>
   ${sacks}
   <g transform="translate(880 1330)"><rect x="-90" y="-60" width="180" height="110" rx="12" fill="#333"/><rect x="-70" y="-45" width="140" height="40" fill="#7CE08A"/>
    <rect x="-50" y="${-60 - rp * 140}" width="100" height="${rp * 140}" fill="#fff"/></g>`);
}
