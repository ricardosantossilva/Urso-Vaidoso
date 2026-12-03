// Backgrounds for 2026-12-03 19:00: adegaSVG (Alentejo-style wine cellar with giant clay talhas, oak barrels, a swinging lamp and a dripping tap) and mirandelaSVG (Mirandela-style long old stone bridge over the Tua river at dusk with twinkling Christmas lights and reflections)
// Needs the W() helper defined in sabugal_cafe.js (load that file first).
function adegaSVG(t = 0) {
  const sw = Math.sin(t * 1.6) * 6;
  const talha = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 -260 Q -170 -120 -110 40 Q -60 120 0 120 Q 60 120 110 40 Q 170 -120 70 -260 Z" fill="#B5643A"/><ellipse cx="0" cy="-262" rx="72" ry="18" fill="#8E4A2A"/><path d="M-120 -100 Q 0 -70 120 -100" stroke="#8E4A2A" stroke-width="10" fill="none"/><path d="M-60 -220 Q -110 -100 -70 20" stroke="#E0A070" stroke-width="16" fill="none" opacity=".5"/></g>`;
  const barrel = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="120" ry="120" fill="#7A4A2A"/><ellipse cx="0" cy="0" rx="100" ry="100" fill="#9A6236"/>${[0, 1, 2, 3].map(i => `<line x1="-100" y1="${-60 + i * 40}" x2="100" y2="${-60 + i * 40}" stroke="#7A4A2A" stroke-width="5"/>`).join('')}<circle r="104" fill="none" stroke="#3A3A3A" stroke-width="10"/><circle r="70" fill="none" stroke="#3A3A3A" stroke-width="6"/></g>`;
  const drip = (t * 0.9) % 1;
  return W(`<rect width="1080" height="1920" fill="#3A2418"/>
   <path d="M0 420 Q 540 120 1080 420 L1080 0 L0 0 Z" fill="#2A1A10"/>
   <path d="M0 420 Q 540 120 1080 420" stroke="#E8DCC4" stroke-width="40" fill="none"/>
   <rect y="420" width="1080" height="640" fill="#E8DCC4"/>
   ${Array.from({ length: 6 }, (_, i) => `<path d="M${i * 200 - 20} 420 L${i * 200 - 20} 1060" stroke="#D6C7A8" stroke-width="6"/>`).join('')}
   <g transform="translate(540 380) rotate(${sw})"><line x1="0" y1="-380" x2="0" y2="0" stroke="#222" stroke-width="5"/><path d="M-60 0 L60 0 L40 50 L-40 50 Z" fill="#2E2E2E"/><circle cy="60" r="26" fill="#FFE3A3" opacity="${0.85 + 0.15 * Math.sin(t * 9)}"/></g>
   <ellipse cx="${540 + sw * 20}" cy="700" rx="420" ry="250" fill="#FFE3A3" opacity=".12"/>
   ${barrel(150, 900)}${barrel(930, 900)}${barrel(150, 650)}
   <rect y="1060" width="1080" height="860" fill="#7A5638"/>
   ${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${1100 + i * 95}" x2="1080" y2="${1100 + i * 95}" stroke="#664629" stroke-width="5"/>`).join('')}
   ${talha(80, 1120, 0.75)}${talha(1010, 1110, 0.8)}
   <g transform="translate(940 1250)"><rect x="-8" y="-40" width="16" height="50" fill="#888"/><rect x="-30" y="-50" width="60" height="16" fill="#AAA"/><circle cx="0" cy="${20 + drip * 120}" r="${9 - drip * 3}" fill="#7A1E2E" opacity="${1 - drip * 0.6}"/><ellipse cx="0" cy="180" rx="60" ry="14" fill="#7A1E2E" opacity=".7"/></g>`);
}
function mirandelaSVG(t = 0) {
  let stars = ''; for (let i = 0; i < 30; i++) { const x = (i * 137) % 1080, y = (i * 61) % 520; stars += `<circle cx="${x}" cy="${y}" r="${2 + i % 3}" fill="#fff" opacity="${0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))}"/>`; }
  const n = 9, aw = 1080 / n;
  let arches = '', lights = '', refl = '';
  for (let i = 0; i < n; i++) { const x = i * aw; arches += `<path d="M${x + 12} 1160 L${x + 12} 1100 Q ${x + aw / 2} 1010 ${x + aw - 12} 1100 L${x + aw - 12} 1160 Z" fill="#1E2A3E"/>`; }
  for (let i = 0; i < 28; i++) { const x = 20 + i * 38.5, y = 960 + Math.sin(i * 0.9) * 6; const c = ['#FFD45C', '#E2365B', '#7FD3FF', '#9BE37A'][i % 4]; const o = 0.4 + 0.6 * Math.abs(Math.sin(t * 3 + i * 0.7)); lights += `<circle cx="${x}" cy="${y}" r="9" fill="${c}" opacity="${o}"/>`; refl += `<rect x="${x - 5}" y="${1250 + i % 3 * 30 + Math.sin(t * 2 + i) * 10}" width="10" height="${40 + (i % 4) * 15}" fill="${c}" opacity="${o * 0.35}"/>`; }
  return W(`<rect width="1080" height="1920" fill="url(#msk)"/>${stars}
   <circle cx="830" cy="260" r="70" fill="#FFF3D0"/><circle cx="858" cy="244" r="64" fill="#2A2F5A"/>
   <path d="M0 860 Q 200 780 420 830 Q 700 880 1080 790 L1080 980 L0 980 Z" fill="#26314F"/>
   ${Array.from({ length: 7 }, (_, i) => `<rect x="${60 + i * 150}" y="${800 - (i % 3) * 40}" width="110" height="${180 + (i % 3) * 40}" fill="#33405F"/><rect x="${85 + i * 150}" y="${840 - (i % 3) * 40}" width="26" height="30" fill="#FFD77A" opacity="${(i + Math.floor(t)) % 3 ? 0.9 : 0.3}"/>`).join('')}
   <rect y="970" width="1080" height="190" fill="#8C8170"/><rect y="960" width="1080" height="20" fill="#A89C88"/>${arches}
   <rect y="1160" width="1080" height="760" fill="#16233A"/>
   ${Array.from({ length: 8 }, (_, i) => `<path d="M${(i * 170 + t * 40) % 1200 - 100} ${1200 + i * 80} q 40 -10 80 0" stroke="#4A6A8A" stroke-width="5" fill="none" opacity=".6"/>`).join('')}
   ${refl}${lights}
   <path d="M0 1700 Q 540 1620 1080 1700 L1080 1920 L0 1920 Z" fill="#2E3A28"/>`,
   `<linearGradient id="msk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2F5A"/><stop offset=".7" stop-color="#7A4A7A"/><stop offset="1" stop-color="#E89A6A"/></linearGradient>`);
}
