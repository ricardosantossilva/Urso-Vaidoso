// 2026-12-31 19:00 O Urso responde #35 Parte 2: marquiseSVG (Lisbon apartment enclosed balcony (marquise) at night with a big wall flip calendar flipping between JULHO and OUTUBRO, potted geranium, aluminium window frames, city lights and distant fireworks), multibancoSVG (cobbled old-town street at night with a cash machine wall (multibanco) with a blinking screen, a tiled facade, a street lamp and falling New Year confetti)
const WB2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function marquiseSVG(t = 0) {
  let city = ''; for (let i = 0; i < 24; i++) { const x = 40 + i * 44, h = 120 + (i * 71) % 220; city += `<rect x="${x}" y="${1000 - h}" width="40" height="${h}" fill="#1A2A48"/>`; for (let j = 0; j < 4; j++) city += `<rect x="${x + 8}" y="${1000 - h + 20 + j * 40}" width="10" height="14" fill="#FFD27A" opacity="${(Math.sin(t * 1.5 + i * 3 + j) > 0) ? 0.9 : 0.25}"/>`; }
  let fw = ''; [[250, 640, '#FF5A7A'], [820, 600, '#5AD1FF'], [560, 560, '#FFD45C']].forEach(([x, y, c], k) => { const p = ((t * 0.6 + k * 0.33) % 1); for (let a = 0; a < 12; a++) { const an = a * Math.PI / 6; fw += `<circle cx="${x + Math.cos(an) * 90 * p}" cy="${y + Math.sin(an) * 90 * p}" r="6" fill="${c}" opacity="${1 - p}"/>`; } });
  const flip = Math.floor(t / 1.6) % 2, ph = (t % 1.6) / 1.6, sk = ph < 0.15 ? Math.cos(ph / 0.15 * Math.PI) : 1;
  const month = flip ? 'OUTUBRO' : 'JULHO';
  return WB2(`<rect width="1080" height="1920" fill="#0E1A33"/>${fw}${city}
  <rect x="0" y="380" width="1080" height="640" fill="none" stroke="#B8C2CF" stroke-width="22"/><line x1="360" y1="380" x2="360" y2="1020" stroke="#B8C2CF" stroke-width="16"/><line x1="720" y1="380" x2="720" y2="1020" stroke="#B8C2CF" stroke-width="16"/>
  <rect x="0" y="1020" width="1080" height="900" fill="#E9DCC6"/><rect x="0" y="1020" width="1080" height="30" fill="#C9B79A"/>
  <rect x="0" y="1560" width="1080" height="360" fill="#B5734E"/><path d="M0 1560 L1080 1560" stroke="#8E5536" stroke-width="10"/>
  <g transform="translate(700 1090)"><rect x="0" y="0" width="330" height="380" rx="14" fill="#fff" stroke="#9AA4B2" stroke-width="6"/><rect x="0" y="0" width="330" height="90" rx="14" fill="#C8202C"/><circle cx="90" cy="0" r="12" fill="#444"/><circle cx="240" cy="0" r="12" fill="#444"/>
   <g transform="translate(165 50) scale(1 ${sk.toFixed(3)})"><text x="0" y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#fff">${month}</text></g>
   <text x="165" y="230" text-anchor="middle" font-family="Inter" font-weight="900" font-size="150" fill="#0B2343">31</text><text x="165" y="320" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#C8202C">IUC</text></g>
  <g transform="translate(70 1400) rotate(${Math.sin(t * 2) * 3})"><rect x="0" y="80" width="120" height="100" fill="#B5502E"/><circle cx="30" cy="60" r="34" fill="#2F8A4A"/><circle cx="90" cy="50" r="38" fill="#2F8A4A"/><circle cx="30" cy="40" r="16" fill="#E23A4A"/><circle cx="85" cy="30" r="16" fill="#E23A4A"/></g>`);
}
function multibancoSVG(t = 0) {
  let conf = ''; const cols = ['#FFD45C', '#FF5A7A', '#5AD1FF', '#7CE38B']; for (let i = 0; i < 40; i++) { const x = (i * 137 + Math.sin(t + i) * 30) % 1080, y = ((i * 211 + t * 160) % 1900); conf += `<rect x="${x}" y="${y}" width="16" height="10" fill="${cols[i % 4]}" transform="rotate(${(t * 120 + i * 40) % 360} ${x} ${y})"/>`; }
  let tiles = ''; for (let i = 0; i < 12; i++) for (let j = 0; j < 14; j++) tiles += `<rect x="${i * 90}" y="${380 + j * 80}" width="88" height="78" fill="${(i + j) % 2 ? '#2E5FA8' : '#E8EEF7'}" opacity=".9"/>`;
  const blink = Math.sin(t * 5) > 0;
  let cob = ''; for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) cob += `<ellipse cx="${(i * 130 + (j % 2) * 65) % 1140}" cy="${1600 + j * 70}" rx="58" ry="28" fill="#8A8F99" stroke="#5E636C" stroke-width="4"/>`;
  return WB2(`<rect width="1080" height="1920" fill="#101B36"/>${tiles}<rect x="0" y="1500" width="1080" height="420" fill="#6E737C"/>${cob}
  <g transform="translate(360 560)"><rect x="0" y="0" width="360" height="560" rx="20" fill="#3A3F48"/><rect x="0" y="0" width="360" height="90" rx="20" fill="#0B6E4F"/><text x="180" y="62" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#fff">MB</text>
   <rect x="40" y="120" width="280" height="190" rx="10" fill="${blink ? '#7FD7FF' : '#4FA9D8'}"/><text x="180" y="210" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#0B2343">PAGAR IUC</text><text x="180" y="260" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="#0B2343">€ ---</text>
   ${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${80 + c * 70}" y="${340 + r * 46}" width="56" height="36" rx="6" fill="#C9CED6"/>`).join('')).join('')}
   <rect x="80" y="530" width="200" height="14" rx="7" fill="#111"/></g>
  <g><rect x="920" y="380" width="18" height="1120" fill="#2A2A2A"/><path d="M890 380 L968 380 L950 330 L908 330 Z" fill="#2A2A2A"/><circle cx="929" cy="400" r="${60 + Math.sin(t * 3) * 4}" fill="#FFD27A" opacity=".35"/></g>${conf}`);
}
