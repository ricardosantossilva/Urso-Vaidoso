// Backgrounds for 2026-11-29 11:00 (O Urso responde #10 Parte 1): restauradoresSVG (Lisbon Praça dos Restauradores with the 1640 obelisk and waving flags),
// escritorioVazioSVG (empty open-plan office on a ponte Monday with a flipping desk calendar), feriasSVG (HR corner with a big 'DIAS DE FÉRIAS' flip counter)
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function restauradoresSVG(t = 0) {
  const flag = (x, y, ph) => { const a = Math.sin(t * 3 + ph) * 10, b = Math.sin(t * 3 + ph + 1.2) * 10;
    return `<g transform="translate(${x} ${y})"><rect x="-4" y="0" width="8" height="300" fill="#4A4F57"/>
      <path d="M4 6 Q 40 ${6 + a} 80 6 Q 120 ${6 - b} 150 8 L150 98 Q 120 ${98 - b} 80 96 Q 40 ${96 + a} 4 96 Z" fill="#C8202C"/>
      <path d="M4 6 Q 30 ${6 + a * .7} 60 6 L60 96 Q 30 ${96 + a * .7} 4 96 Z" fill="#1F7A3A"/>
      <circle cx="60" cy="${51 + a * .3}" r="20" fill="#F3C230"/><circle cx="60" cy="${51 + a * .3}" r="10" fill="#C8202C"/></g>`; };
  let pigeons = ''; for (let i = 0; i < 5; i++) { const x = (i * 230 + t * 40 * (i % 2 ? 1 : -1) + 2000) % 1080, y = 1290 + (i % 3) * 30, hop = Math.abs(Math.sin(t * 5 + i)) * 8;
    pigeons += `<g transform="translate(${x} ${y - hop})"><ellipse rx="20" ry="12" fill="#8D93A0"/><circle cx="${i % 2 ? 16 : -16}" cy="-10" r="8" fill="#7A808C"/></g>`; }
  let cars = ''; for (let i = 0; i < 2; i++) { const x = ((t * 180 + i * 600) % 1500) - 250, c = i ? '#F2C230' : '#1F1F24';
    cars += `<g transform="translate(${x} 1180)"><rect x="0" y="0" width="220" height="60" rx="18" fill="${c}"/><rect x="40" y="-38" width="130" height="46" rx="14" fill="${c}"/><rect x="52" y="-30" width="50" height="32" rx="6" fill="#BFE3F5"/><rect x="108" y="-30" width="50" height="32" rx="6" fill="#BFE3F5"/><circle cx="50" cy="62" r="22" fill="#222"/><circle cx="170" cy="62" r="22" fill="#222"/>${i ? '<rect x="90" y="-52" width="40" height="14" rx="4" fill="#111"/>' : ''}</g>`; }
  const facade = (x, w, h, c, win) => { let s = `<rect x="${x}" y="${1150 - h}" width="${w}" height="${h}" fill="${c}"/>`;
    for (let r = 0; r < Math.floor((h - 60) / 110); r++) for (let k = 0; k < Math.floor(w / 90); k++) s += `<rect x="${x + 22 + k * 90}" y="${1150 - h + 40 + r * 110}" width="46" height="70" rx="4" fill="${win}"/>`; return s; };
  return W(`<rect width="1080" height="1920" fill="url(#rsk)"/>
   ${[0, 1, 2].map(i => `<ellipse cx="${(i * 420 + t * 12) % 1300 - 100}" cy="${430 + i * 60}" rx="130" ry="34" fill="#fff" opacity=".8"/>`).join('')}
   ${facade(-20, 330, 560, '#E9D2A6', '#5E7A94')}${facade(780, 320, 600, '#D9B7C2', '#5E7A94')}
   <g><rect x="300" y="610" width="480" height="540" fill="#EDE5D4"/><rect x="300" y="610" width="480" height="40" fill="#C9B48E"/>
     ${[0, 1, 2, 3].map(k => `<rect x="${330 + k * 115}" y="680" width="80" height="300" rx="8" fill="#3E5368"/>`).join('')}
     <rect x="330" y="1000" width="420" height="30" fill="#C9B48E"/></g>
   <g transform="translate(540 0)">
     <path d="M-34 1110 L-20 470 L0 430 L20 470 L34 1110 Z" fill="#F1ECE1" stroke="#CFC6B4" stroke-width="4"/>
     <rect x="-90" y="1040" width="180" height="70" fill="#E4DCCB"/><rect x="-120" y="1100" width="240" height="40" fill="#D6CCB7"/>
     <text x="0" y="1085" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="34" fill="#7A6A4A">1640</text>
     <g transform="translate(-150 1060)"><rect x="-30" y="0" width="60" height="50" fill="#D6CCB7"/><path d="M-20 0 q 20 -60 40 0 Z" fill="#8B7B5A"/></g>
     <g transform="translate(150 1060)"><rect x="-30" y="0" width="60" height="50" fill="#D6CCB7"/><path d="M-20 0 q 20 -60 40 0 Z" fill="#8B7B5A"/></g></g>
   ${flag(150, 820, 0)}${flag(820, 800, 1.7)}
   <rect y="1150" width="1080" height="110" fill="#5B5F66"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${i * 200 + 40}" y="1200" width="90" height="10" fill="#EEE"/>`).join('')}
   ${cars}
   <rect y="1260" width="1080" height="660" fill="#F2EEE6"/>
   ${Array.from({ length: 9 }, (_, i) => `<path d="M-20 ${1300 + i * 70} q 135 ${i % 2 ? 40 : -40} 270 0 t 270 0 t 270 0 t 270 0 t 270 0" stroke="#2A2D33" stroke-width="16" fill="none"/>`).join('')}
   ${pigeons}`,
   `<linearGradient id="rsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FC1EA"/><stop offset="1" stop-color="#DDF0FA"/></linearGradient>`);
}

function escritorioVazioSVG(t = 0) {
  const desk = (x, y, s, light) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-150" y="0" width="300" height="20" fill="#C79A6A"/><rect x="-140" y="20" width="14" height="120" fill="#8E6A46"/><rect x="126" y="20" width="14" height="120" fill="#8E6A46"/>
    <rect x="-60" y="-100" width="120" height="80" rx="6" fill="#20262E"/><rect x="-52" y="-92" width="104" height="64" rx="4" fill="${light ? '#7FD3F0' : '#36404C'}"/><rect x="-8" y="-20" width="16" height="20" fill="#20262E"/>
    <g transform="translate(-20 150) rotate(${Math.sin(t * 1.5 + x) * 6})"><rect x="-40" y="-90" width="80" height="80" rx="16" fill="#3C6E8F"/><rect x="-44" y="-14" width="88" height="20" rx="8" fill="#2F5873"/><rect x="-4" y="6" width="8" height="40" fill="#333"/></g></g>`;
  const pg = Math.floor(t / 1.2) % 2;
  return W(`<rect width="1080" height="1920" fill="#E7ECEF"/>
   <rect x="60" y="420" width="960" height="420" fill="#BCD9EA"/>${[0, 1, 2].map(i => `<rect x="${60 + i * 320}" y="420" width="12" height="420" fill="#9AA6AF"/>`).join('')}<rect x="1008" y="420" width="12" height="420" fill="#9AA6AF"/>
   ${[0, 1, 2, 3, 4].map(i => `<rect x="${100 + i * 190}" y="${640 - (i % 3) * 70}" width="140" height="${200 + (i % 3) * 70}" fill="#8FA9BA"/>`).join('')}
   ${[0, 1].map(i => `<ellipse cx="${(i * 500 + t * 20) % 1100}" cy="${500 + i * 40}" rx="90" ry="24" fill="#fff" opacity=".9"/>`).join('')}
   <rect x="60" y="840" width="960" height="14" fill="#9AA6AF"/>
   ${[-1, 0, 1].map(i => `<g transform="translate(${540 + i * 340} 330)"><rect x="-4" y="0" width="8" height="40" fill="#666"/><path d="M-60 40 L60 40 L40 70 L-40 70 Z" fill="#2F3B48"/><ellipse cx="0" cy="74" rx="44" ry="${8 + Math.sin(t * 4 + i) * 2}" fill="#FFF7C8" opacity=".8"/></g>`).join('')}
   <rect y="1000" width="1080" height="920" fill="#B9A58C"/>${Array.from({ length: 8 }, (_, i) => `<rect x="0" y="${1000 + i * 120}" width="1080" height="4" fill="#A8947A"/>`).join('')}
   ${desk(220, 960, 0.9, false)}${desk(860, 960, 0.9, false)}
   <g transform="translate(940 860)"><rect x="-40" y="60" width="80" height="80" fill="#C2643D"/><g transform="rotate(${Math.sin(t * 2) * 5})">${[-40, -15, 10, 35].map((a, i) => `<ellipse cx="0" cy="-10" rx="18" ry="70" fill="#3E8B4A" transform="rotate(${a}) translate(0 -20)"/>`).join('')}</g></g>
   <g transform="translate(540 1000)"><rect x="-120" y="-150" width="240" height="170" rx="12" fill="#fff" stroke="#9AA6AF" stroke-width="6"/><rect x="-120" y="-150" width="240" height="50" rx="12" fill="#C8202C"/>
     <text x="0" y="-114" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#fff">${pg ? 'TERÇA' : 'SEGUNDA'}</text>
     <text x="0" y="-12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="96" fill="#0A1F3C">${pg ? '1' : '30'}</text></g>
   <g transform="translate(150 900)"><rect x="-60" y="-120" width="120" height="120" rx="10" fill="#fff" stroke="#C8202C" stroke-width="6"/><text x="0" y="-70" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#C8202C">FECHADO</text><text x="0" y="-30" text-anchor="middle" font-size="44">🔒</text></g>`);
}

function feriasSVG(t = 0) {
  const n = t < 0 ? 22 : 22;
  const flip = (t * 0.9) % 1;
  let papers = ''; for (let i = 0; i < 6; i++) { const y = ((t * 60 + i * 180) % 1100) + 380, x = 80 + (i * 167) % 920;
    papers += `<rect x="${x}" y="${y}" width="50" height="64" rx="4" fill="#fff" opacity=".55" transform="rotate(${Math.sin(t * 2 + i) * 30} ${x + 25} ${y + 32})"/>`; }
  return W(`<rect width="1080" height="1920" fill="#2C3E57"/>
   <rect y="0" width="1080" height="1000" fill="#3A5172"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 90}" y="0" width="45" height="1000" fill="#36496A"/>`).join('')}
   <g transform="translate(540 650)"><rect x="-330" y="-200" width="660" height="400" rx="26" fill="#111A27" stroke="#C9A24A" stroke-width="10"/>
     <text x="0" y="-130" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#FFD45C" letter-spacing="6">DIAS DE FÉRIAS</text>
     ${[-1, 1].map((d, i) => `<g transform="translate(${d * 110} 40)"><rect x="-95" y="-120" width="190" height="240" rx="16" fill="#1E2A3B"/><rect x="-95" y="-3" width="190" height="6" fill="#0A0F18"/>
       <text x="0" y="70" text-anchor="middle" font-family="Inter" font-weight="900" font-size="190" fill="#fff">${i ? (flip < .5 ? '2' : '?') : '2'}</text></g>`).join('')}
   </g>
   ${papers}
   <rect y="1000" width="1080" height="920" fill="#6E5A48"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 120}" y="1000" width="4" height="920" fill="#5E4C3C"/>`).join('')}
   <g transform="translate(160 960)"><rect x="-50" y="0" width="100" height="40" fill="#8A7360"/><text x="0" y="-10" text-anchor="middle" font-size="60">🗂️</text></g>
   <g transform="translate(930 940) rotate(${Math.sin(t * 2.4) * 8})"><rect x="-6" y="-120" width="12" height="120" fill="#888"/><circle cy="-130" r="34" fill="#FFD45C" opacity="${.6 + Math.sin(t * 5) * .3}"/></g>`);
}
