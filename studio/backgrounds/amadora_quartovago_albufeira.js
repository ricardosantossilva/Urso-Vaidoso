// New backgrounds (2026-12-02 11:00, O Urso responde #13 Parte 1):
// amadoraSVG: Amadora-style hillside of tall suburban apartment blocks at dusk with 'ARRENDA-SE' signs, windows switching on, a suburban train crossing a concrete viaduct
// quartoSVG: small spare bedroom (quarto vago) with a bare single bed, stacked boxes, a swinging bare bulb and a window over Covilhã-style hillside town under the snowy Serra da Estrela at night
// albufeiraSVG: Albufeira-style whitewashed old town on the cliff above the beach at night, with blinking Christmas light garlands, rolling waves and a moon
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function amadoraSVG(t = 0) {
  const block = (x, y, w, h, c, seed) => {
    let win = '';
    for (let r = 0; r < Math.floor(h / 70); r++) for (let i = 0; i < Math.floor(w / 60); i++) {
      const on = Math.sin(seed * 13 + r * 7.1 + i * 3.3 + Math.floor(t * 0.8 + (r + i + seed) % 5) * 1.7) > 0.1;
      win += `<rect x="${x + 16 + i * 60}" y="${y + 20 + r * 70}" width="34" height="40" fill="${on ? '#FFD98A' : '#3E4C66'}"/>`;
    }
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>${win}`;
  };
  const sign = (x, y, sw) => `<g transform="translate(${x} ${y}) rotate(${Math.sin(t * 2 + sw) * 3})"><rect x="-70" y="0" width="140" height="56" rx="6" fill="#C8202C"/><text x="0" y="38" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="#fff">ARRENDA-SE</text></g>`;
  const tx = ((t * 160) % 1900) - 700;
  let train = '';
  for (let c = 0; c < 4; c++) train += `<g transform="translate(${tx + c * 170} 1040)"><rect width="160" height="58" rx="12" fill="#E9EEF3"/><rect y="40" width="160" height="10" fill="#2E6DB4"/>${[0, 1, 2, 3].map(k => `<rect x="${12 + k * 37}" y="10" width="26" height="22" rx="3" fill="#2B3A55"/>`).join('')}</g>`;
  return W(`<rect width="1080" height="1920" fill="url(#ask)"/>
   <circle cx="860" cy="420" r="70" fill="#FFB37A" opacity=".85"/>
   <path d="M0 860 Q 300 700 600 780 T 1080 720 L1080 1100 L0 1100 Z" fill="#6E7F5C"/>
   ${block(30, 470, 250, 560, '#D9C7A8', 1)}${block(300, 400, 220, 630, '#C9B6C9', 2)}${block(540, 520, 240, 510, '#E3D2B5', 3)}${block(800, 450, 250, 580, '#BFCAD6', 4)}
   ${sign(155, 640, 0)}${sign(670, 700, 1.5)}${sign(925, 600, 3)}
   <rect y="1030" width="1080" height="16" fill="#8E8E8E"/><rect y="1098" width="1080" height="22" fill="#9C9C9C"/>
   ${[100, 360, 620, 880].map(x => `<rect x="${x}" y="1120" width="40" height="220" fill="#A8A8A8"/>`).join('')}
   ${train}
   <line x1="0" y1="1012" x2="1080" y2="1012" stroke="#555" stroke-width="3"/>
   <rect y="1340" width="1080" height="580" fill="#B9B2A4"/>
   ${Array.from({ length: 9 }, (_, r) => `<path d="M-40 ${1380 + r * 64} ${Array.from({ length: 22 }, (_, i) => `l 25 ${i % 2 ? -14 : 14}`).join(' ')} l 25 14" stroke="#555" stroke-width="6" fill="none" opacity=".35"/>`).join('')}
   ${[140, 940].map(x => `<rect x="${x - 6}" y="1060" width="12" height="300" fill="#2B3440"/><circle cx="${x}" cy="1050" r="20" fill="#FFE9A8"/><circle cx="${x}" cy="1050" r="${60 + Math.sin(t * 3) * 6}" fill="#FFE9A8" opacity=".2"/>`).join('')}`,
    `<linearGradient id="ask" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B4A86"/><stop offset=".55" stop-color="#D98A8A"/><stop offset="1" stop-color="#F6C48E"/></linearGradient>`);
}

function quartoSVG(t = 0) {
  const sw = Math.sin(t * 1.6) * 6;
  let snow = '';
  for (let i = 0; i < 18; i++) { const x = 600 + (i * 53) % 340, y = 470 + ((t * 40 + i * 37) % 330); snow += `<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity=".85"/>`; }
  return W(`<rect width="1080" height="1920" fill="#D8C9E0"/>
   ${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 90}" y="0" width="45" height="1300" fill="#CDBBD6" opacity=".6"/>`).join('')}
   <g><rect x="580" y="440" width="380" height="380" fill="url(#qsk)"/>
     <path d="M580 700 L680 560 L760 640 L860 520 L960 620 L960 820 L580 820 Z" fill="#7C8FA8"/>
     <path d="M680 560 L715 610 L700 605 L690 620 L660 588 Z M860 520 L900 580 L880 572 L866 590 L835 560 Z" fill="#fff"/>
     ${Array.from({ length: 14 }, (_, i) => `<rect x="${592 + (i * 27) % 350}" y="${730 + (i % 4) * 20}" width="18" height="14" fill="#FFD98A" opacity="${0.6 + 0.4 * Math.sin(t * 2 + i)}"/>`).join('')}
     ${snow}
     <rect x="570" y="430" width="400" height="400" fill="none" stroke="#FFFFFF" stroke-width="20"/><rect x="765" y="430" width="10" height="400" fill="#fff"/><rect x="570" y="625" width="400" height="10" fill="#fff"/></g>
   <line x1="300" y1="0" x2="${300 + sw}" y2="220" stroke="#333" stroke-width="4"/><circle cx="${300 + sw}" cy="240" r="26" fill="#FFF3B0"/><circle cx="${300 + sw}" cy="240" r="90" fill="#FFF3B0" opacity=".18"/>
   <rect x="60" y="560" width="250" height="160" rx="6" fill="#C9A56B"/><rect x="60" y="560" width="250" height="26" fill="#B08D55"/><text x="185" y="670" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#6B4A32">TRALHA</text>
   <rect x="90" y="420" width="200" height="140" rx="6" fill="#D6B47A" transform="rotate(${Math.sin(t * 1.2) * 1.5} 190 560)"/>
   <rect y="1300" width="1080" height="620" fill="#A9784F"/>${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${1340 + i * 72}" x2="1080" y2="${1340 + i * 72}" stroke="#8E6240" stroke-width="5"/>`).join('')}
   <g transform="translate(330 1000)"><rect x="0" y="0" width="420" height="40" fill="#7A5235"/><rect x="0" y="-140" width="30" height="300" fill="#6B4A32"/><rect x="390" y="-60" width="30" height="220" fill="#6B4A32"/><rect x="20" y="-30" width="380" height="40" rx="10" fill="#EFEFEF"/><rect x="0" y="40" width="20" height="120" fill="#6B4A32"/></g>
   <rect y="1290" width="1080" height="14" fill="#7A5235"/>
   <g transform="translate(830 960)"><rect width="150" height="90" fill="#fff" rx="6"/><text x="75" y="58" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#2B3A55">QUARTO</text></g>`,
    `<linearGradient id="qsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14204A"/><stop offset="1" stop-color="#3B4F8A"/></linearGradient>`);
}

function albufeiraSVG(t = 0) {
  let bulbs = '';
  for (let i = 0; i < 26; i++) { const x = i * 44, y = 640 + Math.sin(i * 0.5) * 24; bulbs += `<circle cx="${x}" cy="${y}" r="9" fill="${['#FF5A5A', '#FFD45C', '#5AD1FF', '#7CFF8A'][(i + Math.floor(t * 3)) % 4]}"/>`; }
  let waves = '';
  for (let r = 0; r < 5; r++) waves += `<path d="M0 ${1170 + r * 34 + Math.sin(t * 2 + r) * 6} ${Array.from({ length: 12 }, () => 'q 45 -14 90 0').join(' ')}" stroke="#BFE3F5" stroke-width="5" fill="none" opacity="${0.7 - r * 0.1}"/>`;
  const house = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#F4F1EA"/><rect x="${x}" y="${y}" width="${w}" height="10" fill="#E8C27A"/><rect x="${x + w / 2 - 14}" y="${y + h - 50}" width="28" height="50" fill="#2E6DB4"/><rect x="${x + 12}" y="${y + 22}" width="22" height="26" fill="#FFD98A"/>`;
  return W(`<rect width="1080" height="1920" fill="url(#bsk)"/>
   ${Array.from({ length: 16 }, (_, i) => `<circle cx="${(i * 191) % 1080}" cy="${40 + (i * 61) % 380}" r="${2 + (i % 2)}" fill="#fff" opacity="${0.5 + 0.5 * Math.sin(t * 2 + i)}"/>`).join('')}
   <circle cx="880" cy="160" r="60" fill="#FFF6D8"/><circle cx="905" cy="145" r="58" fill="#1A2550"/>
   <path d="M0 700 L0 1060 L1080 1060 L1080 760 Q 800 700 500 720 Q 250 680 0 700 Z" fill="#C98A4F"/>
   ${house(40, 520, 140, 180)}${house(200, 560, 120, 140)}${house(340, 500, 160, 200)}${house(520, 545, 130, 155)}${house(670, 510, 150, 190)}${house(840, 555, 120, 145)}${house(960, 530, 120, 170)}
   <rect x="580" y="430" width="50" height="90" fill="#F4F1EA"/><path d="M570 430 L605 380 L640 430 Z" fill="#E8C27A"/>
   ${bulbs}
   <rect y="1060" width="1080" height="260" fill="#1F4E86"/>${waves}
   <rect y="1300" width="1080" height="620" fill="#E8D2A6"/>
   ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 137) % 1080}" cy="${1340 + (i * 71) % 560}" r="${3 + (i % 3)}" fill="#D6BC8A"/>`).join('')}
   <path d="M0 1300 ${Array.from({ length: 12 }, () => 'q 45 12 90 0').join(' ')}" fill="none" stroke="#fff" stroke-width="8" opacity="${0.6 + 0.3 * Math.sin(t * 2)}"/>`,
    `<linearGradient id="bsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1638"/><stop offset="1" stop-color="#3A3F86"/></linearGradient>`);
}
if (typeof module !== 'undefined') module.exports = { amadoraSVG, quartoSVG, albufeiraSVG };
