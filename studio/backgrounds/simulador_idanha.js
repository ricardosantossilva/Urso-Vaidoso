// New backgrounds: simuladorSVG (home desk at night with a laptop running a property value simulator), idanhaSVG (Idanha-a-Velha-style Roman granite village at dusk with storks)
const W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function simuladorSVG(t = 0) {
  // wall with rainy window, desk lamp, laptop with ticking value bar, mug steam, calendar
  let rain = ''; for (let i = 0; i < 26; i++) { const x = 700 + (i * 53) % 300, y = 420 + ((t * 420 + i * 97) % 380); rain += `<line x1="${x}" y1="${y}" x2="${x - 6}" y2="${y + 26}" stroke="#9FC3E6" stroke-width="3" opacity=".7"/>`; }
  const bar = 120 + ((t * 60) % 260);
  const val = Math.floor(40000 + ((t * 9000) % 90000)).toLocaleString('pt-PT');
  const steam = [0, 1, 2].map(i => { const k = ((t * 0.6 + i / 3) % 1); return `<path d="M${880 + i * 14} ${1030 - k * 120} q 14 -20 0 -40" stroke="#fff" stroke-width="6" fill="none" opacity="${0.6 * (1 - k)}"/>`; }).join('');
  const lampSw = Math.sin(t * 1.2) * 3;
  return W2(`<rect width="1080" height="1920" fill="#2A3550"/>
   <rect x="0" y="0" width="1080" height="1100" fill="#34416A"/>
   <g><rect x="680" y="400" width="340" height="420" fill="#13213D" stroke="#C9B48A" stroke-width="14"/>${rain}
     <line x1="850" y1="400" x2="850" y2="820" stroke="#C9B48A" stroke-width="10"/><line x1="680" y1="610" x2="1020" y2="610" stroke="#C9B48A" stroke-width="10"/></g>
   <g transform="translate(90 420)"><rect width="230" height="250" rx="8" fill="#FBF5EA"/><rect width="230" height="60" rx="8" fill="#C8202C"/>
     <text x="115" y="44" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#fff">2027</text>
     ${Array.from({ length: 12 }, (_, i) => `<rect x="${18 + (i % 4) * 52}" y="${80 + Math.floor(i / 4) * 52}" width="40" height="40" fill="${i === 5 ? '#FFD45C' : '#E6DCCB'}"/>`).join('')}</g>
   <g transform="translate(470 360) rotate(${lampSw})"><line x1="0" y1="0" x2="0" y2="200" stroke="#222" stroke-width="6"/><path d="M-70 260 L-40 200 L40 200 L70 260 Z" fill="#2E8C7A"/><ellipse cx="0" cy="262" rx="70" ry="12" fill="#FFE9A8"/></g>
   <path d="M410 1100 L530 1100 L760 1500 L180 1500 Z" fill="#FFE9A8" opacity=".12"/>
   <rect x="0" y="1100" width="1080" height="820" fill="#7A5638"/><rect x="0" y="1100" width="1080" height="26" fill="#94694A"/>
   <g transform="translate(180 760)"><rect width="520" height="330" rx="18" fill="#1B2430"/><rect x="18" y="18" width="484" height="294" rx="8" fill="#EAF2FA"/>
     <rect x="18" y="18" width="484" height="54" fill="#2E6DB4"/><text x="260" y="56" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#fff">SIMULADOR VPT</text>
     <rect x="50" y="110" width="420" height="40" rx="8" fill="#D2DEEA"/><rect x="50" y="110" width="${bar}" height="40" rx="8" fill="#C8202C"/>
     <text x="260" y="220" text-anchor="middle" font-family="Inter" font-weight="900" font-size="52" fill="#0B2343">${val} €</text>
     <text x="260" y="276" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#5A6B80">valor patrimonial estimado</text>
     <path d="M-40 330 L560 330 L600 360 L-80 360 Z" fill="#3A4656"/></g>
   <g transform="translate(860 1040)"><rect x="0" y="0" width="70" height="80" rx="8" fill="#F3C969"/><path d="M70 18 q 30 0 30 22 q 0 22 -30 22" stroke="#F3C969" stroke-width="10" fill="none"/></g>${steam}`);
}
function idanhaSVG(t = 0) {
  // Roman granite village at dusk: cathedral front, Roman gate tower with stork nest, olive trees, flying storks, granite paving
  const sun = 640 + Math.sin(t * 0.3) * 6;
  const stork = (x, y, k) => `<g transform="translate(${x} ${y})"><path d="M-40 0 Q -20 ${-14 * Math.sin(t * 5 + k)} 0 0 Q 20 ${-14 * Math.sin(t * 5 + k)} 40 0" stroke="#1B1B1B" stroke-width="6" fill="none"/><ellipse rx="14" ry="6" fill="#fff"/><line x1="12" y1="0" x2="30" y2="4" stroke="#E2563B" stroke-width="4"/></g>`;
  const birds = [0, 1].map(i => stork(((t * 50 + i * 500) % 1300) - 100, 460 + i * 70, i)).join('');
  const olive = (x, s) => `<g transform="translate(${x} 1060) rotate(${Math.sin(t * 1.3 + x) * 2})"><path d="M-12 0 L-18 150 L18 150 L12 0 Z" fill="#6B5440"/><ellipse cx="0" cy="-20" rx="${90 * s}" ry="${60 * s}" fill="#7C9A5E"/><ellipse cx="-40" cy="10" rx="${50 * s}" ry="${36 * s}" fill="#8FAE6E"/></g>`;
  let stones = ''; for (let r = 0; r < 8; r++) for (let c = 0; c < 11; c++) stones += `<rect x="${c * 104 - (r % 2) * 50}" y="${1210 + r * 90}" width="98" height="84" rx="10" fill="${['#A49C8F', '#B3AB9E', '#978F82'][(r + c) % 3]}"/>`;
  return W2(`<rect width="1080" height="1920" fill="url(#idsk)"/>
   <circle cx="840" cy="${sun}" r="80" fill="#FFC872" opacity=".95"/>
   ${birds}
   <path d="M0 980 Q 270 900 540 960 T 1080 940 L1080 1220 L0 1220 Z" fill="#8E9B6B"/>
   <g transform="translate(120 700)"><rect width="300" height="480" fill="#B8AE9C"/><path d="M0 0 L150 -110 L300 0 Z" fill="#A89E8C"/>
     <path d="M110 480 L110 330 Q150 280 190 330 L190 480 Z" fill="#4A3B2C"/><circle cx="150" cy="130" r="44" fill="#6B5D4A"/><circle cx="150" cy="130" r="30" fill="#FFCF7A" opacity="${0.6 + 0.3 * Math.sin(t * 2)}"/>
     <rect x="20" y="40" width="40" height="440" fill="#A89E8C"/><rect x="240" y="40" width="40" height="440" fill="#A89E8C"/></g>
   <g transform="translate(640 660)"><rect width="230" height="520" fill="#A49A88"/>${Array.from({ length: 5 }, (_, i) => `<rect x="${i * 48}" y="-36" width="34" height="36" fill="#A49A88"/>`).join('')}
     <path d="M60 520 L60 380 Q115 320 170 380 L170 520 Z" fill="#3E3226"/>
     <ellipse cx="115" cy="-50" rx="70" ry="22" fill="#6E5A3C"/>${stork(115, -78, 2)}</g>
   ${olive(520, 1)}${olive(960, 1.2)}
   ${stones}`,
   `<linearGradient id="idsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B4B7E"/><stop offset=".55" stop-color="#E9927A"/><stop offset="1" stop-color="#FFD7A0"/></linearGradient>`);
}
