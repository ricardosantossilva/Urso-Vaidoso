// O Urso responde #27 Parte 2 (2026-12-23 19:00): senhorioSVG (landlord's home study at night with a laptop bank statement blinking 'I. SELO 4%'), eclusaSVG (Douro-style dam lock at dusk with rising water lifting a tourist boat and a level gauge)
const W4 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function senhorioSVG(t = 0) {
  const blink = Math.floor(t * 2) % 2 === 0;
  const sw = Math.sin(t * 1.8) * 6;
  const drops = Array.from({ length: 26 }, (_, i) => { const y = ((t * 420 + i * 97) % 380); return `<line x1="${90 + (i * 37) % 330}" y1="${420 + y}" x2="${84 + (i * 37) % 330}" y2="${440 + y}" stroke="#9FC3E6" stroke-width="3" opacity=".7"/>`; }).join('');
  const rows = ['RENDA T1', 'PRESTAÇÃO', 'JUROS', 'I. SELO 4%'];
  return W4(`<rect width="1080" height="1920" fill="#3D3550"/>
   ${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 120}" y="0" width="60" height="1100" fill="#463D5C"/>`).join('')}
   <rect x="70" y="400" width="380" height="420" fill="#1B2A44" stroke="#7A5A3A" stroke-width="18"/>
   ${[0, 1, 2, 3].map(k => `<rect x="${90 + k * 85}" y="${640 - (k % 2) * 50}" width="60" height="${180 + (k % 2) * 50}" fill="#24395A"/>`).join('')}
   ${[0, 1, 2, 3].map(k => `<rect x="${104 + k * 85}" y="${670 - (k % 2) * 50}" width="14" height="14" fill="${(Math.floor(t * 0.7) + k) % 3 ? '#FFD982' : '#24395A'}"/>`).join('')}
   ${drops}<line x1="260" y1="400" x2="260" y2="820" stroke="#7A5A3A" stroke-width="10"/><line x1="70" y1="610" x2="450" y2="610" stroke="#7A5A3A" stroke-width="10"/>
   <rect x="560" y="420" width="440" height="330" rx="10" fill="#C9A16B" stroke="#7A5A3A" stroke-width="12"/>
   <rect x="590" y="450" width="200" height="140" fill="#FBF5EA" transform="rotate(-3 690 520)"/><text x="690" y="500" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#0B2343" transform="rotate(-3 690 520)">CONTRATO</text><text x="690" y="535" text-anchor="middle" font-family="Inter" font-weight="800" font-size="20" fill="#0B2343" transform="rotate(-3 690 520)">ARRENDAMENTO</text>
   <rect x="820" y="460" width="150" height="110" fill="#FFE27A" transform="rotate(4 895 515)"/><text x="895" y="525" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#7A2E3A" transform="rotate(4 895 515)">T1 €€</text>
   <circle cx="690" cy="460" r="9" fill="#C8202C"/><circle cx="895" cy="465" r="9" fill="#2F6FB5"/>
   <rect x="620" y="620" width="320" height="100" fill="#FBF5EA"/>${Array.from({ length: 4 }, (_, i) => `<rect x="${640 + i * 75}" y="635" width="60" height="70" fill="none" stroke="#C8202C" stroke-width="${i === Math.floor(t) % 4 ? 6 : 2}"/>`).join('')}
   <g transform="translate(860 0) rotate(${sw} 0 0)"><line x1="0" y1="0" x2="0" y2="330" stroke="#222" stroke-width="4"/><path d="M-60 330 L60 330 L30 280 L-30 280 Z" fill="#2E7D5B"/><ellipse cx="0" cy="335" rx="50" ry="12" fill="#FFE7A0" opacity="${0.7 + 0.3 * Math.sin(t * 6)}"/></g>
   <rect y="1100" width="1080" height="820" fill="#5B3F2A"/><rect y="1100" width="1080" height="24" fill="#7A5A3A"/>
   <g transform="translate(540 1000)"><rect x="-230" y="-190" width="460" height="290" rx="16" fill="#20242C"/><rect x="-212" y="-172" width="424" height="250" rx="6" fill="#EAF2FA"/>
    <rect x="-212" y="-172" width="424" height="40" fill="#0B2343"/><text x="0" y="-143" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="#fff">EXTRATO</text>
    ${rows.map((r, i) => `<text x="-190" y="${-95 + i * 44}" font-family="Inter" font-weight="800" font-size="26" fill="${i === 3 ? '#C8202C' : '#0B2343'}" opacity="${i === 3 && !blink ? 0.3 : 1}">${r}</text><rect x="90" y="${-115 + i * 44}" width="${60 + i * 12}" height="22" rx="4" fill="${i === 3 ? '#C8202C' : '#9FB3C8'}" opacity="${i === 3 && !blink ? 0.3 : 1}"/>`).join('')}
    <path d="M-260 100 L260 100 L300 130 L-300 130 Z" fill="#3A3F4A"/></g>
   ${Array.from({ length: 20 }, (_, i) => `<rect x="${(i * 173) % 1080}" y="${1180 + (i * 61) % 700}" width="${80 + (i % 3) * 40}" height="6" rx="3" fill="#4A3322"/>`).join('')}`);
}

function eclusaSVG(t = 0) {
  const lvl = 1180 - ((t * 40) % 260);   // water rises, then resets
  const bob = Math.sin(t * 2) * 6;
  const birds = Array.from({ length: 4 }, (_, i) => { const x = ((t * 60 + i * 300) % 1300) - 100; return `<path d="M${x} ${470 + i * 30} q 14 -14 28 0 q 14 -14 28 0" stroke="#3B2E4A" stroke-width="5" fill="none"/>`; }).join('');
  return W4(`<rect width="1080" height="1920" fill="url(#skyE)"/>
   <circle cx="820" cy="520" r="70" fill="#FFB36B" opacity=".95"/>${birds}
   <path d="M0 700 L180 560 L360 650 L560 520 L760 640 L1080 540 L1080 900 L0 900 Z" fill="#6E7F5A"/>
   ${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 130} ${760 + (i % 2) * 20} q 60 -20 120 0" stroke="#8FA06A" stroke-width="8" fill="none"/>`).join('')}
   <rect x="0" y="820" width="1080" height="70" fill="#B9B2A3"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 92 + 10}" y="830" width="60" height="50" fill="#A39C8C"/>`).join('')}
   <rect x="0" y="890" width="120" height="1030" fill="#9E978A"/><rect x="960" y="890" width="120" height="1030" fill="#9E978A"/>
   <rect x="120" y="${lvl}" width="840" height="${1920 - lvl}" fill="#3E7A8C"/>
   ${Array.from({ length: 8 }, (_, i) => `<path d="M${150 + i * 100} ${lvl + 30 + (i % 3) * 40} q 25 ${-8 + Math.sin(t * 3 + i) * 6} 50 0" stroke="#7DB6C4" stroke-width="5" fill="none"/>`).join('')}
   <g transform="translate(540 ${lvl - 40 + bob})"><path d="M-260 0 L260 0 L220 60 L-220 60 Z" fill="#7A2E3A"/><rect x="-200" y="-70" width="400" height="70" rx="8" fill="#FBF5EA"/>
     ${Array.from({ length: 6 }, (_, i) => `<rect x="${-180 + i * 62}" y="-55" width="40" height="34" rx="4" fill="#2F6FB5"/>`).join('')}<rect x="-40" y="-130" width="80" height="60" fill="#FBF5EA"/><rect x="-10" y="-170" width="20" height="40" fill="#0B2343"/></g>
   <g transform="translate(70 0)"><rect x="-26" y="900" width="52" height="1000" fill="#FBF5EA"/>${Array.from({ length: 10 }, (_, i) => `<rect x="-26" y="${920 + i * 100}" width="${i % 2 ? 30 : 52}" height="6" fill="#C8202C"/><text x="0" y="${975 + i * 100}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="#0B2343">${10 - i}</text>`).join('')}</g>
   <rect x="960" y="1000" width="90" height="140" rx="10" fill="#0B2343"/><circle cx="1005" cy="1040" r="22" fill="${Math.floor(t * 1.5) % 2 ? '#C8202C' : '#4A1418'}"/><circle cx="1005" cy="1100" r="22" fill="${Math.floor(t * 1.5) % 2 ? '#1E3A24' : '#3BD16F'}"/>`,
   `<linearGradient id="skyE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A5A9A"/><stop offset=".55" stop-color="#F09A8A"/><stop offset="1" stop-color="#FFD09A"/></linearGradient>`);
}
