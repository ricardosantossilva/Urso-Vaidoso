// 2026-12-21 19:00: postoSVG (roadside petrol station at night on a national road, pumps labelled GASOLINA and GASÓLEO, glowing canopy, blinking price board, passing car lights), camionagemSVG (regional bus station / central de camionagem at dusk with a coach pulling in, a taxi rank, a farm tractor and a big goods lorry on the road behind, departures board)
// reuses W() and CAR() from parque_ponte_stand.js
function postoSVG(t = 0) {
  let stars = ''; for (let i = 0; i < 26; i++) stars += `<circle cx="${(i * 137) % 1080}" cy="${40 + (i * 61) % 150}" r="${1.5 + (i % 3)}" fill="#fff" opacity="${0.3 + 0.7 * Math.abs(Math.sin(t * 1.5 + i))}"/>`;
  const carX = ((t * 260) % 1700) - 300;
  const pump = (x, lab, col) => `<g transform="translate(${x} 900)"><rect x="-70" y="0" width="140" height="330" rx="14" fill="#E9EEF3"/><rect x="-70" y="0" width="140" height="70" rx="14" fill="${col}"/>
    <text x="0" y="48" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${lab.length > 7 ? 26 : 30}" fill="#fff">${lab}</text>
    <rect x="-48" y="95" width="96" height="60" rx="6" fill="#10202E"/><text x="0" y="137" text-anchor="middle" font-family="monospace" font-weight="700" font-size="30" fill="#7CF29B">${(Math.floor(t * 7) % 100).toString().padStart(2, '0')},${(Math.floor(t * 31) % 100).toString().padStart(2, '0')}</text>
    <path d="M70 120 Q120 140 110 230" stroke="#1B2430" stroke-width="10" fill="none"/><rect x="95" y="225" width="30" height="50" rx="6" fill="#1B2430"/></g>`;
  return W(`<rect width="1080" height="1920" fill="url(#sky)"/>${stars}
   <circle cx="900" cy="120" r="46" fill="#F7F1D2"/><circle cx="920" cy="108" r="44" fill="#1B2347"/>
   <path d="M0 700 Q200 640 400 690 T800 670 T1080 690 L1080 760 L0 760 Z" fill="#141B33"/>
   <rect x="0" y="760" width="1080" height="1160" fill="#2A2F3E"/>
   <rect x="0" y="1460" width="1080" height="460" fill="#3A3F50"/>
   ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${i * 200 + ((t * 60) % 200) - 100}" y="1680" width="110" height="16" fill="#E9E2C8" opacity=".7"/>`).join('')}
   <rect x="80" y="430" width="920" height="70" rx="10" fill="#1E6B4F"/><rect x="80" y="500" width="920" height="40" fill="#F4F4F4" opacity="${0.85 + 0.15 * Math.sin(t * 3)}"/>
   <rect x="160" y="540" width="26" height="380" fill="#C9CED6"/><rect x="894" y="540" width="26" height="380" fill="#C9CED6"/>
   <path d="M120 540 L960 540 L1040 1000 L40 1000 Z" fill="#FFF6D0" opacity=".08"/>
   <g transform="translate(40 560)"><rect width="230" height="250" rx="12" fill="#10202E" stroke="#1E6B4F" stroke-width="8"/>
    <text x="115" y="50" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#fff">PREÇOS</text>
    <text x="20" y="110" font-family="Inter" font-weight="800" font-size="26" fill="#FFD45C">GASOLINA</text>
    <text x="20" y="190" font-family="Inter" font-weight="800" font-size="26" fill="#7CC8F2">GASÓLEO</text>
    <rect x="20" y="125" width="190" height="34" rx="4" fill="#C8202C" opacity="${0.6 + 0.4 * Math.abs(Math.sin(t * 2.5))}"/><rect x="20" y="205" width="190" height="34" rx="4" fill="#2FA36B" opacity="${0.6 + 0.4 * Math.abs(Math.sin(t * 2.5 + 1))}"/></g>
   ${pump(420, 'GASOLINA', '#C8202C')}${pump(660, 'GASÓLEO', '#2F6FB0')}
   <rect x="330" y="1230" width="420" height="40" rx="8" fill="#8A90A3"/>
   <g transform="translate(${carX} 1600) scale(.55)">${CAR('#3A7BD5', '#25528F')}</g>
   <ellipse cx="${carX + 140}" cy="1570" rx="140" ry="22" fill="#FFF3B0" opacity=".25"/>`,
   `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D1430"/><stop offset="1" stop-color="#2B2F5C"/></linearGradient>`);
}
function camionagemSVG(t = 0) {
  const coachX = 1150 - Math.min(1, t / 4 % 6) * 620 - 0;
  const lorryX = ((t * 150) % 1600) - 400;
  const taxi = (x) => `<g transform="translate(${x} 1300) scale(.5)">${CAR('#1B1B1B', '#2FA36B')}<rect x="-40" y="-200" width="90" height="36" rx="6" fill="#FFD45C"/><text x="5" y="-174" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="#1B1B1B">TÁXI</text></g>`;
  let clouds = ''; for (let i = 0; i < 4; i++) { const x = ((t * 18 + i * 300) % 1400) - 200; clouds += `<ellipse cx="${x}" cy="${110 + i * 40}" rx="${110 + i * 20}" ry="30" fill="#FFD9B8" opacity=".55"/>`; }
  return W(`<rect width="1080" height="1920" fill="url(#dusk)"/>${clouds}
   <circle cx="200" cy="640" r="70" fill="#FFB25C" opacity=".9"/>
   <path d="M0 640 L120 600 L260 630 L420 590 L600 625 L780 585 L940 615 L1080 590 L1080 720 L0 720 Z" fill="#6B5A7A"/>
   <rect x="0" y="700" width="1080" height="60" fill="#56606E"/>
   <g transform="translate(${lorryX} 740) scale(.55)"><rect x="-260" y="-230" width="360" height="200" fill="#E9EEF3"/><text x="-80" y="-115" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#2F6FB0">+3.500 kg</text><rect x="100" y="-170" width="120" height="140" rx="12" fill="#C8202C"/><rect x="130" y="-155" width="70" height="50" fill="#BFE3F5"/><circle cx="-180" cy="-10" r="34" fill="#1B2430"/><circle cx="-60" cy="-10" r="34" fill="#1B2430"/><circle cx="160" cy="-10" r="34" fill="#1B2430"/></g>
   <g transform="translate(${880 + Math.sin(t) * 6} 740)"><rect x="-60" y="-80" width="90" height="60" rx="8" fill="#2FA36B"/><rect x="-40" y="-120" width="50" height="45" fill="#BFE3F5" stroke="#2FA36B" stroke-width="6"/><circle cx="-45" cy="-15" r="32" fill="#1B2430"/><circle cx="20" cy="-10" r="20" fill="#1B2430"/><rect x="18" y="-110" width="8" height="30" fill="#555"/><circle cx="22" cy="${-120 - (t * 30) % 40}" r="${8 + (t * 10) % 8}" fill="#ccc" opacity=".6"/></g>
   <rect x="0" y="760" width="1080" height="1160" fill="#C9C2B4"/>
   <rect x="0" y="420" width="1080" height="70" fill="#0B2343"/><text x="540" y="470" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff" letter-spacing="6">CENTRAL DE CAMIONAGEM</text>
   <rect x="60" y="490" width="20" height="560" fill="#8A90A3"/><rect x="1000" y="490" width="20" height="560" fill="#8A90A3"/>
   <g transform="translate(700 520)"><rect width="300" height="170" rx="10" fill="#10202E"/><text x="20" y="40" font-family="Inter" font-weight="900" font-size="24" fill="#FFD45C">PARTIDAS</text>
    ${['19:05', '19:20', '19:45'].map((h, i) => `<text x="20" y="${80 + i * 36}" font-family="monospace" font-weight="700" font-size="24" fill="${i === Math.floor(t) % 3 ? '#7CF29B' : '#DDE'}">${h}  CAIS ${i + 1}</text>`).join('')}</g>
   <rect x="0" y="1180" width="1080" height="740" fill="#8E8A82"/>
   ${[0, 1, 2, 3, 4].map(i => `<rect x="${i * 230 + 40}" y="1180" width="12" height="160" fill="#FFD45C"/>`).join('')}
   <g transform="translate(${Math.max(560, 1300 - t * 220)} 1170)"><rect x="-380" y="-330" width="760" height="300" rx="40" fill="#F2F2F2"/><rect x="-380" y="-130" width="760" height="40" fill="#2F6FB0"/>
    ${[0, 1, 2, 3, 4].map(i => `<rect x="${-340 + i * 140}" y="-290" width="110" height="110" rx="10" fill="#9FD0EE"/>`).join('')}
    <rect x="-380" y="-330" width="760" height="40" rx="20" fill="#0B2343"/><circle cx="-230" cy="-20" r="50" fill="#1B2430"/><circle cx="250" cy="-20" r="50" fill="#1B2430"/><rect x="350" y="-110" width="24" height="18" rx="4" fill="#FFF3B0"/></g>
   ${taxi(170)}`,
   `<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B3A78"/><stop offset=".6" stop-color="#E88A6A"/><stop offset="1" stop-color="#F7C48A"/></linearGradient>`);
}
