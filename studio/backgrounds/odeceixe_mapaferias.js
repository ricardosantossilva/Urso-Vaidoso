// O Urso responde #22 Parte 2 (2026-12-18 19:00)
// odeceixeSVG: Odeceixe-style beach where the river meets the sea, summer, cliffs, umbrellas, waves.
// mapaferiasSVG: office staff room with a big "MAPA DE FÉRIAS" wall board, a coffee machine with steam, a ticking clock.
function odeceixeSVG(t = 0) {
  let waves = '';
  for (let i = 0; i < 5; i++) {
    const y = 1180 + i * 38, dx = Math.sin(t * 1.4 + i) * 30;
    waves += `<path d="M-40 ${y} q 70 ${-18} 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0" transform="translate(${dx} 0)" fill="none" stroke="rgba(255,255,255,${0.55 - i * 0.08})" stroke-width="7"/>`;
  }
  let umbrellas = '';
  [[150, 1420, '#C8202C'], [430, 1480, '#FFD45C'], [760, 1430, '#2F8FD8'], [960, 1520, '#2FA36B']].forEach(([x, y, c], i) => {
    const sw = Math.sin(t * 2 + i) * 3;
    umbrellas += `<g transform="translate(${x} ${y}) rotate(${sw})"><rect x="-4" y="0" width="8" height="170" fill="#6B4A32"/><path d="M-110 10 Q0 -90 110 10 Z" fill="${c}"/><path d="M-110 10 Q-55 -20 0 10 Q55 -20 110 10" fill="rgba(255,255,255,.35)"/></g>`;
  });
  const sunY = 420 + Math.sin(t * 0.5) * 8;
  let gulls = '';
  for (let i = 0; i < 3; i++) { const x = ((t * 60 + i * 330) % 1300) - 100, y = 560 + i * 40 + Math.sin(t * 3 + i) * 12;
    gulls += `<path d="M${x} ${y} q 18 -16 34 0 q 16 -16 34 0" fill="none" stroke="#2A2A2A" stroke-width="5"/>`; }
  return `<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="odsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5DB7F0"/><stop offset="1" stop-color="#CDEBFA"/></linearGradient>
  <linearGradient id="odsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F7FB8"/><stop offset="1" stop-color="#4CC3D6"/></linearGradient></defs>
  <rect width="1080" height="1920" fill="url(#odsky)"/>
  <circle cx="860" cy="${sunY}" r="90" fill="#FFE27A"/><circle cx="860" cy="${sunY}" r="130" fill="#FFE27A" opacity=".25"/>
  ${gulls}
  <path d="M0 760 L0 1180 L360 1180 Q300 980 220 900 Q150 800 0 760 Z" fill="#B8864E"/>
  <path d="M0 820 Q120 850 190 930 L150 1180 L0 1180 Z" fill="#9A6B3A"/>
  <path d="M0 760 Q120 740 230 830" fill="none" stroke="#5E8C3A" stroke-width="30"/>
  <path d="M1080 700 L1080 1180 L740 1180 Q800 950 900 860 Q980 760 1080 700 Z" fill="#C49358"/>
  <path d="M1080 700 Q960 720 870 840" fill="none" stroke="#5E8C3A" stroke-width="30"/>
  <circle cx="1000" cy="770" r="14" fill="#fff"/><rect x="960" y="760" width="40" height="30" fill="#fff"/>
  <rect x="0" y="1120" width="1080" height="260" fill="url(#odsea)"/>
  <path d="M300 1380 Q420 1300 560 1260 Q700 1220 760 1180 L820 1180 Q760 1260 620 1320 Q480 1380 420 1420 Z" fill="#3FA9C9" opacity=".8"/>
  ${waves}
  <rect x="0" y="1360" width="1080" height="560" fill="#F1D9A6"/>
  <path d="M0 1360 Q270 1340 540 1365 T1080 1355 L1080 1390 L0 1390 Z" fill="#fff" opacity=".6"/>
  ${umbrellas}
  <rect x="80" y="1700" width="200" height="60" rx="10" fill="#E2365B" transform="rotate(-6 180 1730)"/>
  <rect x="820" y="1740" width="200" height="60" rx="10" fill="#2F8FD8" transform="rotate(5 920 1770)"/>
</svg>`;
}

function mapaferiasSVG(t = 0) {
  const months = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
  let grid = '';
  months.forEach((m, i) => {
    const x = 170 + i * 64;
    grid += `<text x="${x + 28}" y="540" font-family="Inter,sans-serif" font-weight="800" font-size="20" fill="#0B2343" text-anchor="middle">${m}</text>`;
    for (let r = 0; r < 5; r++) grid += `<rect x="${x}" y="${560 + r * 52}" width="56" height="44" fill="${(i === 7 && r % 2 === 0) || (i === 11) ? (i === 11 ? '#C8202C' : '#2FA36B') : '#EEF2F6'}" opacity="${i === 11 ? 0.6 + 0.4 * Math.abs(Math.sin(t * 3 + r)) : 1}"/>`;
  });
  let steam = '';
  for (let i = 0; i < 3; i++) { const p = ((t * 0.6 + i / 3) % 1);
    steam += `<path d="M${880 + i * 14} ${1260 - p * 140} q 14 -20 0 -40 q -14 -20 0 -40" fill="none" stroke="rgba(255,255,255,${0.7 * (1 - p)})" stroke-width="6"/>`; }
  const ang = t * 36;
  return `<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">
  <rect width="1080" height="1920" fill="#E9E1D2"/>
  <rect x="0" y="0" width="1080" height="420" fill="#DCD2BF"/>
  <rect x="0" y="1500" width="1080" height="420" fill="#8E9AA8"/>
  <rect x="0" y="1500" width="1080" height="14" fill="#5A6676"/>
  <rect x="130" y="440" width="820" height="440" rx="14" fill="#fff" stroke="#0B2343" stroke-width="10"/>
  <rect x="130" y="440" width="820" height="60" fill="#0B2343"/>
  <text x="540" y="482" font-family="Inter,sans-serif" font-weight="900" font-size="34" fill="#FFD45C" text-anchor="middle" letter-spacing="6">MAPA DE FÉRIAS</text>
  ${grid}
  <circle cx="160" cy="1000" r="0" fill="none"/>
  <g transform="translate(980 980)"><circle r="62" fill="#fff" stroke="#0B2343" stroke-width="8"/>
    <line x1="0" y1="0" x2="0" y2="-40" stroke="#0B2343" stroke-width="7" transform="rotate(${ang})"/>
    <line x1="0" y1="0" x2="28" y2="0" stroke="#C8202C" stroke-width="7"/></g>
  <rect x="760" y="1300" width="240" height="200" rx="16" fill="#3A3F48"/>
  <rect x="790" y="1330" width="110" height="60" rx="8" fill="#1B2430"/>
  <circle cx="950" cy="1360" r="14" fill="${Math.sin(t * 5) > 0 ? '#2FA36B' : '#14532D'}"/>
  <rect x="840" y="1420" width="70" height="70" rx="8" fill="#fff"/>
  ${steam}
  <rect x="40" y="1380" width="280" height="120" rx="12" fill="#B5835A"/>
  <rect x="60" y="1300" width="60" height="80" rx="8" fill="#2F8FD8"/><rect x="140" y="1320" width="60" height="60" rx="8" fill="#FFD45C"/>
  <path d="M60 940 l40 -60 l40 60 Z" fill="#5E8C3A"/><rect x="88" y="940" width="24" height="40" fill="#6B4A32"/>
</svg>`;
}
