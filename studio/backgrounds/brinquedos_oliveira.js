// New backgrounds: brinquedosSVG (old toy shop window on a Christmas evening), oliveiraSVG (Guimarães-style Largo da Oliveira medieval square at night with Christmas lights)
const W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function brinquedosSVG(t = 0) {
  // shop front: dark green wood, big window with shelves of toys, a spinning top, a toy train going round, swaying garland, falling snow outside
  let snow = '';
  for (let i = 0; i < 40; i++) { const x = (i * 97 + Math.sin(t + i) * 20) % 1080, y = (i * 211 + t * (40 + (i % 5) * 12)) % 1920; snow += `<circle cx="${x}" cy="${y}" r="${3 + (i % 3)}" fill="#fff" opacity=".8"/>`; }
  const gift = (x, y, w, h, c, r) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${c}"/><rect x="-8" y="${-h}" width="16" height="${h}" fill="${r}"/><rect x="${-w / 2}" y="${-h / 2 - 8}" width="${w}" height="16" fill="${r}"/><path d="M0 ${-h} q -30 -30 -30 0 Z M0 ${-h} q 30 -30 30 0 Z" fill="${r}"/></g>`;
  const ang = (t * 220) % 360;
  const top = `<g transform="translate(250 980)"><ellipse rx="70" ry="22" fill="#000" opacity=".2" cy="70"/><g transform="rotate(${Math.sin(t * 3) * 8})"><path d="M-70 0 Q 0 -60 70 0 L 0 70 Z" fill="#E2365B"/><path d="M-70 0 Q 0 20 70 0" stroke="#FFD45C" stroke-width="10" fill="none" transform="translate(0 ${Math.sin(ang / 57) * 6})"/><rect x="-6" y="-70" width="12" height="40" fill="#6B4A32"/></g></g>`;
  const tx = 160 + ((t * 120) % 760);
  const train = `<g transform="translate(${tx} 1160)"><rect x="-60" y="-50" width="120" height="50" fill="#C8202C"/><rect x="20" y="-90" width="40" height="40" fill="#C8202C"/><rect x="-50" y="-80" width="30" height="30" fill="#333"/><circle cx="-35" cy="5" r="16" fill="#222"/><circle cx="35" cy="5" r="16" fill="#222"/><circle cx="${-40 - ((t * 60) % 40)}" cy="${-100 - ((t * 60) % 40)}" r="${12 + ((t * 60) % 40) / 3}" fill="#fff" opacity="${1 - ((t * 60) % 40) / 40}"/></g>`;
  let bulbs = '';
  for (let i = 0; i < 12; i++) { const x = 90 + i * 82, y = 440 + Math.sin(i * 0.9) * 18 + Math.sin(t * 2 + i) * 4; const on = (Math.floor(t * 3) + i) % 3; bulbs += `<circle cx="${x}" cy="${y}" r="13" fill="${['#FFD45C', '#E2365B', '#4FC3F7'][on]}"/>`; }
  return W2(`<rect width="1080" height="1920" fill="#14283F"/>
   <rect x="0" y="380" width="1080" height="1240" fill="#1F4D3A"/>
   <rect x="60" y="400" width="960" height="50" fill="#173C2D"/>
   <rect x="70" y="470" width="940" height="850" rx="10" fill="#FFE9B8"/>
   <rect x="70" y="470" width="940" height="850" rx="10" fill="url(#glow)"/>
   <rect x="90" y="760" width="900" height="16" fill="#8B5A3C"/><rect x="90" y="1050" width="900" height="16" fill="#8B5A3C"/><rect x="90" y="1230" width="900" height="16" fill="#8B5A3C"/>
   ${gift(180, 760, 110, 120, '#2FA36B', '#C8202C')}${gift(330, 760, 90, 160, '#4FC3F7', '#FFD45C')}${gift(470, 760, 120, 90, '#E2365B', '#fff')}
   <g transform="translate(680 760)"><circle cx="0" cy="-90" r="50" fill="#A0703A"/><circle cx="-38" cy="-130" r="18" fill="#A0703A"/><circle cx="38" cy="-130" r="18" fill="#A0703A"/><circle cx="0" cy="-30" r="58" fill="#A0703A"/><circle cx="-14" cy="-96" r="6" fill="#222"/><circle cx="14" cy="-96" r="6" fill="#222"/><ellipse cx="0" cy="-78" rx="14" ry="9" fill="#222"/><path d="M-40 -50 h80" stroke="#C8202C" stroke-width="14"/></g>
   <g transform="translate(880 760) rotate(${Math.sin(t * 1.5) * 6})"><rect x="-30" y="-180" width="60" height="150" rx="10" fill="#C8202C"/><circle cx="0" cy="-200" r="30" fill="#F3D0B0"/><rect x="-34" y="-250" width="68" height="40" fill="#222"/><rect x="-30" y="-30" width="22" height="30" fill="#222"/><rect x="8" y="-30" width="22" height="30" fill="#222"/></g>
   ${top}
   <g transform="translate(560 1050)"><rect x="-90" y="-120" width="180" height="120" fill="#FFD45C"/><circle cx="-50" cy="-60" r="26" fill="#C8202C"/><circle cx="10" cy="-60" r="26" fill="#2FA36B"/><circle cx="70" cy="-60" r="0" fill="#4FC3F7"/></g>
   <g transform="translate(820 1050)"><rect x="-80" y="-170" width="160" height="170" fill="#7A2E3A"/><rect x="-60" y="-150" width="120" height="70" fill="#FFE9B8"/><circle cx="0" cy="-40" r="22" fill="#FFD45C"/></g>
   ${train}
   <rect x="70" y="1240" width="940" height="80" fill="#8B5A3C"/>
   ${bulbs}
   <rect x="0" y="1620" width="1080" height="300" fill="#6E7A86"/><path d="M0 1640 H1080" stroke="#4A5560" stroke-width="10"/>
   ${snow}`, `<radialGradient id="glow" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#FFF6D8" stop-opacity=".0"/><stop offset="1" stop-color="#E8B860" stop-opacity=".5"/></radialGradient>`);
}

function oliveiraSVG(t = 0) {
  // medieval square at night: arcaded stone shrine (padrão), granite houses with wooden balconies, a church tower, Christmas light curtains, stars
  let stars = '';
  for (let i = 0; i < 30; i++) { const x = (i * 137) % 1080, y = 40 + (i * 53) % 330; stars += `<circle cx="${x}" cy="${y}" r="${2 + (i % 3)}" fill="#fff" opacity="${0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))}"/>`; }
  const house = (x, w, h, c, b) => {
    let win = '';
    for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) { const on = (Math.floor(t * 0.7 + r + k + x) % 4) > 0; win += `<rect x="${x + 30 + k * (w / 2)}" y="${1280 - h + 70 + r * 150}" width="${w / 2 - 60}" height="90" fill="${on ? '#FFD27A' : '#2A3340'}"/>`; }
    return `<rect x="${x}" y="${1280 - h}" width="${w}" height="${h}" fill="${c}"/><path d="M${x - 10} ${1280 - h} L${x + w / 2} ${1280 - h - 60} L${x + w + 10} ${1280 - h} Z" fill="#8A3B2A"/>${win}<rect x="${x + 10}" y="${1280 - h + 170}" width="${w - 20}" height="14" fill="${b}"/>`;
  };
  let lights = '';
  for (let i = 0; i < 14; i++) { const x = 40 + i * 76; for (let j = 0; j < 5; j++) { const on = (Math.floor(t * 4) + i + j) % 5 !== 0; lights += `<circle cx="${x + Math.sin(t + i) * 3}" cy="${420 + j * 34}" r="6" fill="${on ? '#FFE9A8' : '#7A6A40'}"/>`; } }
  const flagA = Math.sin(t * 3) * 10;
  return W2(`<rect width="1080" height="1920" fill="url(#ns)"/>${stars}
   <circle cx="900" cy="150" r="44" fill="#F6EFD0"/><circle cx="918" cy="138" r="40" fill="#1A2A4A"/>
   <g fill="#9C9384"><rect x="430" y="470" width="220" height="810"/><rect x="415" y="450" width="250" height="30"/><path d="M430 450 L540 330 L650 450 Z" fill="#7E7568"/></g>
   <circle cx="540" cy="560" r="44" fill="#F6EFD0" stroke="#5A5245" stroke-width="8"/><line x1="540" y1="560" x2="${540 + 30 * Math.cos(t)}" y2="${560 + 30 * Math.sin(t)}" stroke="#222" stroke-width="6"/>
   <line x1="540" y1="330" x2="540" y2="270" stroke="#444" stroke-width="6"/><path d="M540 270 l70 ${20 + flagA} l-70 20 Z" fill="#C8202C"/>
   ${house(-20, 300, 700, '#B9AE9A', '#6B4A32')}${house(760, 340, 760, '#C9BFA8', '#6B4A32')}
   <g transform="translate(540 1280)"><rect x="-260" y="-360" width="520" height="40" fill="#A79E8D"/><path d="M-260 -320 h520 v320 h-60 v-200 a 100 100 0 0 0 -160 0 v200 h-80 v-200 a 100 100 0 0 0 -160 0 v200 h-60 Z" fill="#B3AA98"/><path d="M-60 -360 L0 -440 L60 -360 Z" fill="#8F8676"/><rect x="-14" y="-300" width="28" height="90" fill="#5A5245"/></g>
   ${lights}
   <rect x="0" y="1280" width="1080" height="640" fill="#5E5A55"/>
   ${Array.from({ length: 10 }, (_, r) => `<path d="M0 ${1300 + r * 62} H1080" stroke="#4A4642" stroke-width="3"/>`).join('')}
   <g transform="translate(140 1240)"><rect x="-8" y="-220" width="16" height="220" fill="#222"/><circle cx="0" cy="-230" r="${22 + Math.sin(t * 5) * 2}" fill="#FFD27A"/></g>
   <g transform="translate(940 1240)"><rect x="-8" y="-220" width="16" height="220" fill="#222"/><circle cx="0" cy="-230" r="${22 + Math.cos(t * 5) * 2}" fill="#FFD27A"/></g>`,
   `<linearGradient id="ns" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0C1A36"/><stop offset=".6" stop-color="#1A2A4A"/><stop offset="1" stop-color="#2C3550"/></linearGradient>`);
}
