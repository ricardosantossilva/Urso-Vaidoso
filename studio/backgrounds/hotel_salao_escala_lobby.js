// New backgrounds (28 Dec 2026): salaoSVG (hotel ballroom on New Year's Eve), escalaSVG (hotel staff corridor with a 1 JAN shift roster), lobbySVG (hotel lobby at midnight with a 2027 balloon arch and fireworks outside)
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function salaoSVG(t = 0) {
  let conf = ''; for (let i = 0; i < 26; i++) { const x = (i * 97 + Math.sin(t + i) * 30) % 1080, y = ((t * 60 + i * 83) % 1300) + 380; conf += `<rect x="${x}" y="${y}" width="12" height="20" rx="3" fill="${['#FFD45C', '#E2365B', '#7FD1E8', '#FFFFFF'][i % 4]}" transform="rotate(${(t * 90 + i * 40) % 360} ${x} ${y})" opacity=".8"/>`; }
  const table = (x, y, s) => { let c = ''; for (let k = -1; k <= 1; k++) { const f = 0.8 + 0.2 * Math.sin(t * 9 + x + k); c += `<rect x="${k * 50 - 5}" y="-70" width="10" height="40" fill="#FFF6E0"/><ellipse cx="${k * 50}" cy="-80" rx="${7 * f}" ry="${14 * f}" fill="#FFC23D"/>`; }
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="190" ry="50" fill="#FFFFFF"/><rect x="-190" y="0" width="380" height="120" fill="#F2EEE6"/><ellipse cx="0" cy="120" rx="190" ry="40" fill="#E2DCD0"/>${c}<circle cx="-110" cy="-10" r="22" fill="#D9D9D9"/><circle cx="110" cy="-10" r="22" fill="#D9D9D9"/></g>`; };
  let crys = ''; for (let i = -4; i <= 4; i++) { const sw = Math.sin(t * 1.5 + i) * 4; crys += `<line x1="${540 + i * 40}" y1="80" x2="${540 + i * 46 + sw}" y2="${170 - Math.abs(i) * 10}" stroke="#FFF3C4" stroke-width="3"/><circle cx="${540 + i * 46 + sw}" cy="${178 - Math.abs(i) * 10}" r="9" fill="#FFF8DD" opacity="${0.7 + 0.3 * Math.sin(t * 6 + i)}"/>`; }
  return W(`<rect width="1080" height="1920" fill="url(#sw)"/>
   ${[60, 300, 780, 1020].map(x => `<rect x="${x - 24}" y="0" width="48" height="1100" fill="#C9A44C"/><rect x="${x - 34}" y="380" width="68" height="20" fill="#E3C56E"/>`).join('')}
   <path d="M0 0 H1080 V60 Q 540 120 0 60 Z" fill="#5A1020"/>
   <rect x="535" y="0" width="10" height="80" fill="#C9A44C"/><ellipse cx="540" cy="90" rx="200" ry="26" fill="#E3C56E"/>${crys}
   <g transform="translate(900 960)"><circle r="70" fill="#FBF5EA" stroke="#C9A44C" stroke-width="10"/><line x1="0" y1="0" x2="0" y2="-52" stroke="#0B2343" stroke-width="8" stroke-linecap="round"/><line x1="0" y1="0" x2="${Math.sin(-0.1 + t * 0.05) * 40}" y2="${-Math.cos(-0.1 + t * 0.05) * 40}" stroke="#0B2343" stroke-width="10" stroke-linecap="round"/><text y="40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="20" fill="#7A2E3A">23:59</text></g>
   <rect y="1100" width="1080" height="820" fill="#3B0B16"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 120}" y="1100" width="60" height="820" fill="#45101C"/>`).join('')}
   ${table(170, 1250, 0.9)}${table(900, 1230, 0.85)}${table(540, 1180, 0.7)}${table(130, 1650, 1.1)}${table(960, 1640, 1.1)}
   ${conf}`, `<linearGradient id="sw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A1A2C"/><stop offset="1" stop-color="#4A0C18"/></linearGradient>`);
}
function escalaSVG(t = 0) {
  const flick = (t % 2.7) < 0.08 ? 0.35 : 1;
  let lockers = ''; for (let i = 0; i < 9; i++) { const x = i * 120; lockers += `<rect x="${x + 6}" y="1020" width="108" height="420" rx="6" fill="#6E8C9A"/><rect x="${x + 20}" y="1050" width="80" height="10" fill="#557280"/><rect x="${x + 20}" y="1070" width="80" height="10" fill="#557280"/><rect x="${x + 90}" y="1200" width="10" height="40" rx="4" fill="#D8DEE2"/>`; }
  const sw = Math.sin(t * 2) * 5;
  return W(`<rect width="1080" height="1920" fill="#C9D3C2"/>
   <rect y="0" width="1080" height="80" fill="#9FAE97"/>
   <rect x="140" y="20" width="800" height="26" rx="12" fill="#FFFFF2" opacity="${flick}"/><rect x="140" y="46" width="800" height="300" fill="url(#lt)" opacity="${0.35 * flick}"/>
   <g transform="translate(540 380) rotate(${sw})"><line x1="-120" y1="-30" x2="-120" y2="0" stroke="#444" stroke-width="4"/><line x1="120" y1="-30" x2="120" y2="0" stroke="#444" stroke-width="4"/></g>
   <g transform="translate(80 400)"><rect width="320" height="420" rx="10" fill="#B88A55"/><rect x="14" y="14" width="292" height="392" fill="#D6AE7A"/>
     <rect x="40" y="40" width="240" height="300" fill="#FFFFFF" transform="rotate(-2 160 190)"/><text x="160" y="90" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#C8202C">ESCALA</text><text x="160" y="130" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#0B2343">1 JAN</text>
     ${[0, 1, 2, 3, 4].map(r => `<rect x="60" y="${160 + r * 32}" width="${120 + (r * 37) % 80}" height="12" fill="#9FB3C8"/>`).join('')}<circle cx="160" cy="44" r="10" fill="#C8202C"/>
     <rect x="200" y="300" width="90" height="80" fill="#FFF08A" transform="rotate(${6 + sw * 0.5} 245 340)"/></g>
   <rect y="940" width="1080" height="80" fill="#B7C3AF"/>${lockers}
   <rect y="1440" width="1080" height="480" fill="#8E9A86"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 140}" y="1440" width="4" height="480" fill="#7F8A78"/>`).join('')}
   <g transform="translate(${880 + Math.sin(t * 0.8) * 20} 1500)"><rect x="-90" y="0" width="180" height="12" fill="#B0B6BA"/><rect x="-90" y="80" width="180" height="12" fill="#B0B6BA"/><rect x="-86" y="0" width="8" height="160" fill="#8B9195"/><rect x="78" y="0" width="8" height="160" fill="#8B9195"/>${[-60, -20, 20, 60].map(x => `<ellipse cx="${x}" cy="-6" rx="22" ry="8" fill="#FFFFFF"/>`).join('')}<circle cx="-70" cy="170" r="12" fill="#333"/><circle cx="70" cy="170" r="12" fill="#333"/></g>
   <g transform="translate(700 440)"><rect width="300" height="120" rx="12" fill="#0B2343"/><text x="150" y="76" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#FFD45C">SÓ PESSOAL</text></g>`,
   `<linearGradient id="lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFF2"/><stop offset="1" stop-color="#FFFFF2" stop-opacity="0"/></linearGradient>`);
}
function lobbySVG(t = 0) {
  let fw = ''; for (let k = 0; k < 3; k++) { const ph = ((t * 0.6 + k * 0.33) % 1), cx = 200 + k * 340, cy = 130 + (k % 2) * 40, r = 20 + ph * 110; for (let a = 0; a < 12; a++) { const an = a * Math.PI / 6; fw += `<circle cx="${cx + Math.cos(an) * r}" cy="${cy + Math.sin(an) * r}" r="6" fill="${['#FFD45C', '#E2365B', '#7FD1E8'][k]}" opacity="${1 - ph}"/>`; } }
  let balloons = ''; for (let i = 0; i < 15; i++) { const a = Math.PI * i / 14, x = 540 - Math.cos(a) * 470, y = 1000 - Math.sin(a) * 420 + Math.sin(t * 2 + i) * 6; balloons += `<ellipse cx="${x}" cy="${y}" rx="44" ry="52" fill="${i % 2 ? '#E3C56E' : '#F7F2E6'}"/><ellipse cx="${x - 14}" cy="${y - 18}" rx="10" ry="14" fill="#FFFFFF" opacity=".6"/>`; }
  let floor = ''; for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) if ((r + c) % 2) floor += `<rect x="${c * 120}" y="${1400 + r * 90}" width="120" height="90" fill="#2B2B33"/>`;
  const rot = (t * 40) % 90;
  return W(`<rect width="1080" height="1920" fill="#F2E6D0"/>
   <rect x="0" y="0" width="1080" height="330" fill="#0D1B3A"/>${fw}
   ${[0, 270, 540, 810].map(x => `<rect x="${x}" y="0" width="14" height="330" fill="#C9A44C"/>`).join('')}<rect y="330" width="1080" height="20" fill="#C9A44C"/>
   <rect x="0" y="350" width="1080" height="650" fill="#EADBC0"/>${[120, 960].map(x => `<rect x="${x - 30}" y="350" width="60" height="1050" fill="#D9C7A3"/>`).join('')}
   ${balloons}
   <g transform="translate(540 960)"><rect x="-300" y="0" width="600" height="190" rx="10" fill="#7A2E3A"/><rect x="-310" y="-14" width="620" height="24" rx="8" fill="#C9A44C"/><circle cx="200" cy="-30" r="22" fill="#E3C56E"/><rect x="196" y="-56" width="8" height="12" fill="#C9A44C"/></g>
   <rect y="1150" width="1080" height="250" fill="#E8D8B8"/>
   <rect y="1400" width="1080" height="520" fill="#F7F2E6"/>${floor}
   <g transform="translate(960 1250)"><rect x="-70" y="-100" width="140" height="160" fill="#BFD7E6" opacity=".6"/><line x1="0" y1="-100" x2="${Math.cos(rot * Math.PI / 180) * 70}" y2="60" stroke="#C9A44C" stroke-width="6"/><line x1="0" y1="-100" x2="${-Math.cos(rot * Math.PI / 180) * 70}" y2="60" stroke="#C9A44C" stroke-width="6"/></g>`);
}
