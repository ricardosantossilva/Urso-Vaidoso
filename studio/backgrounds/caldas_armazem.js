// Backgrounds: armazemSVG (small business stockroom/back office at night with shelves of boxes, a blinking 'IVA' calculator and a ticking ledger screen), caldasSVG (Caldas da Rainha-style Praça da Fruta market square at night with striped stalls, fruit crates, Christmas bulb garlands and falling snow)
const W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function armazemSVG(t = 0) {
  let shelves = '';
  for (let r = 0; r < 3; r++) { const y = 420 + r * 210; shelves += `<rect x="40" y="${y + 150}" width="1000" height="18" fill="#6B4A32"/>`;
    for (let i = 0; i < 7; i++) { const x = 70 + i * 138, h = 90 + ((i * 7 + r * 3) % 4) * 14, bob = Math.sin(t * 2 + i + r) * 2;
      shelves += `<g transform="translate(0 ${bob})"><rect x="${x}" y="${y + 150 - h}" width="110" height="${h}" fill="${['#C9A46A', '#B88E55', '#D8B57E'][(i + r) % 3]}" stroke="#8A6538" stroke-width="3"/><rect x="${x + 40}" y="${y + 150 - h}" width="30" height="${h}" fill="#E8D3A8" opacity=".6"/></g>`; } }
  const lamp = Math.sin(t * 1.4) * 8;
  const blink = (Math.floor(t * 2) % 2) ? '#FFD45C' : '#8A7A3A';
  let rows = ''; for (let i = 0; i < 5; i++) { const w = 120 + ((i * 53 + Math.floor(t * 3)) % 160); rows += `<rect x="640" y="${1190 + i * 34}" width="${w}" height="14" rx="5" fill="#9FD3B0"/>`; }
  return W2(`<rect width="1080" height="1920" fill="#3A3F4A"/><rect y="380" width="1080" height="860" fill="#4A505C"/>
   <g transform="rotate(${lamp} 540 380)"><line x1="540" y1="380" x2="540" y2="430" stroke="#222" stroke-width="6"/><path d="M490 430 L590 430 L570 400 L510 400 Z" fill="#2C3E50"/><ellipse cx="540" cy="440" rx="60" ry="14" fill="#FFE9A8" opacity=".8"/></g>
   ${shelves}<rect y="1100" width="1080" height="820" fill="#8C6A48"/><rect y="1100" width="1080" height="40" fill="#6B4A32"/>
   <rect x="600" y="1150" width="420" height="260" rx="16" fill="#1B2430"/><rect x="620" y="1170" width="380" height="220" rx="8" fill="#203A2C"/>${rows}
   <rect x="90" y="1160" width="190" height="250" rx="22" fill="#2C2C34"/><rect x="110" y="1180" width="150" height="60" rx="8" fill="#B8C8A8"/><text x="250" y="1228" text-anchor="end" font-family="Inter,sans-serif" font-weight="900" font-size="40" fill="${blink}" stroke="#333" stroke-width="1">IVA</text>
   ${Array.from({ length: 9 }, (_, i) => `<rect x="${115 + (i % 3) * 50}" y="${1260 + Math.floor(i / 3) * 48}" width="40" height="36" rx="8" fill="#55606E"/>`).join('')}`);
}
function caldasSVG(t = 0) {
  let stars = ''; for (let i = 0; i < 30; i++) stars += `<circle cx="${(i * 97) % 1080}" cy="${60 + (i * 53) % 330}" r="${2 + (i % 3)}" fill="#fff" opacity="${0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))}"/>`;
  let snow = ''; for (let i = 0; i < 40; i++) { const x = (i * 71 + Math.sin(t + i) * 30) % 1080, y = (i * 113 + t * 90) % 1920; snow += `<circle cx="${x}" cy="${y}" r="${3 + i % 3}" fill="#fff" opacity=".8"/>`; }
  let houses = ''; const hc = ['#F4E6C8', '#E9B8A0', '#F2D27A', '#CFE0E8', '#F4E6C8', '#E3C1D0'];
  for (let i = 0; i < 6; i++) { const x = i * 180, h = 300 + (i % 3) * 50; houses += `<rect x="${x}" y="${820 - h}" width="180" height="${h}" fill="${hc[i]}" stroke="#7A6A55" stroke-width="3"/><path d="M${x - 6} ${820 - h} L${x + 90} ${760 - h} L${x + 186} ${820 - h} Z" fill="#B65A3A"/>`;
    for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) houses += `<rect x="${x + 30 + k * 80}" y="${840 - h + 30 + j * 110}" width="44" height="70" fill="${(Math.floor(t * 0.7 + i + j + k) % 3) ? '#FFD98A' : '#5A6B80'}"/>`; }
  let bulbs = ''; for (let i = 0; i < 18; i++) { const x = i * 64 + 10, y = 560 + Math.sin(i / 17 * Math.PI) * 60 + Math.sin(t * 2 + i) * 3; bulbs += `<circle cx="${x}" cy="${y}" r="11" fill="${['#FF5A5A', '#FFD45C', '#5AD17A', '#6AB8FF'][(i + Math.floor(t * 3)) % 4]}"/>`; }
  const stall = (x, c) => { let f = ''; for (let i = 0; i < 4; i++) f += `<circle cx="${x + 40 + i * 50}" cy="${1000 + Math.sin(t * 3 + i + x) * 2}" r="20" fill="${['#F28C28', '#E23B3B', '#8BC34A', '#F2D24A'][i]}"/>`;
    let stripes = ''; for (let i = 0; i < 6; i++) stripes += `<rect x="${x + i * 46}" y="880" width="23" height="60" fill="#fff"/>`;
    return `<rect x="${x}" y="880" width="276" height="60" fill="${c}"/>${stripes}<path d="M${x} 940 ${Array.from({ length: 7 }, (_, i) => `q 23 ${22 + Math.sin(t * 3 + i) * 4} 46 0`).join(' ')}" fill="${c}"/><rect x="${x + 10}" y="1020" width="256" height="100" fill="#A07A50"/><rect x="${x + 10}" y="980" width="256" height="50" fill="#7A5434"/>${f}<rect x="${x + 6}" y="940" width="10" height="180" fill="#5A3A20"/><rect x="${x + 260}" y="940" width="10" height="180" fill="#5A3A20"/>`; };
  return W2(`<rect width="1080" height="1920" fill="url(#cs)"/>${stars}<circle cx="900" cy="140" r="50" fill="#FFF4D0"/>
   ${houses}<path d="M0 560 Q 540 680 1080 560" stroke="#333" stroke-width="3" fill="none"/>${bulbs}
   <rect y="820" width="1080" height="1100" fill="#9A8F80"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 100} ${1150 + (i % 2) * 40} q 50 30 100 0" stroke="#7A6F60" stroke-width="6" fill="none"/>`).join('')}
   ${stall(40, '#2FA36B')}${stall(400, '#C8202C')}${stall(760, '#1F4E8C')}${snow}`,
   `<linearGradient id="cs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1A3A"/><stop offset="1" stop-color="#2A3A6A"/></linearGradient>`);
}
