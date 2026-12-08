// Backgrounds for 2026-12-08 11:00 (O Urso responde #19 Parte 1):
// areaSVG: motorway service area at night (fuel canopy, café, passing car lights)
// leziriaSVG: long motorway bridge over the Lezíria do Tejo plains at sunset, egrets, moving car lights
// alcobacaSVG: Alcobaça-style monastery square at dusk, baroque facade with two towers, lit windows, pigeons
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function areaSVG(t = 0) {
  const stars = Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 197) % 1080}" cy="${30 + (i * 83) % 560}" r="${1.5 + (i % 3)}" fill="#fff" opacity="${0.3 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))}"/>`).join('');
  let cars = '';
  for (let i = 0; i < 5; i++) {
    const dir = i % 2 ? 1 : -1, sp = 260 + i * 40;
    const x = dir > 0 ? ((t * sp + i * 300) % 1400) - 160 : 1240 - ((t * sp + i * 300) % 1400);
    const y = dir > 0 ? 905 : 880;
    const c = dir > 0 ? '#FFF4C2' : '#FF4A3A';
    cars += `<g transform="translate(${x} ${y})"><rect x="-60" y="-26" width="120" height="30" rx="10" fill="#1A2233"/><circle cx="${dir * 56}" cy="-10" r="7" fill="${c}"/><ellipse cx="${dir * 120}" cy="-10" rx="70" ry="9" fill="${c}" opacity="${dir > 0 ? .25 : .12}"/></g>`;
  }
  const blink = (Math.sin(t * 5) > 0) ? 1 : 0.35;
  return W(`<rect width="1080" height="1920" fill="url(#ask)"/>${stars}
   <circle cx="900" cy="140" r="60" fill="#F4EBD0" opacity=".9"/><circle cx="878" cy="128" r="60" fill="#14213D" opacity=".25"/>
   <path d="M0 820 L150 700 L300 760 L480 660 L650 740 L820 680 L1080 760 L1080 860 L0 860 Z" fill="#1C2B45"/>
   <rect y="850" width="1080" height="80" fill="#2D3440"/><rect y="888" width="1080" height="4" fill="#E9E2C9" opacity=".6" stroke-dasharray="40 30"/>
   ${Array.from({ length: 14 }, (_, i) => `<rect x="${((i * 90 - t * 120) % 1260 + 1260) % 1260 - 90}" y="889" width="44" height="5" fill="#F2EBD2"/>`).join('')}
   ${cars}
   <rect y="930" width="1080" height="990" fill="#3A3F49"/>
   <g transform="translate(0 0)">
     <rect x="60" y="560" width="960" height="70" rx="8" fill="#E9EEF4"/><rect x="60" y="618" width="960" height="12" fill="#0B6E4F"/>
     <rect x="60" y="630" width="960" height="18" fill="#F7F3E3" opacity=".85"/>
     <path d="M80 648 L1000 648 L1060 940 L20 940 Z" fill="#FFF6C9" opacity=".10"/>
     ${[200, 540, 880].map(x => `<rect x="${x - 14}" y="630" width="28" height="300" fill="#D8DEE6"/>`).join('')}
     ${[350, 730].map(x => `<g transform="translate(${x} 780)"><rect x="-50" y="0" width="100" height="150" rx="10" fill="#E9EEF4"/><rect x="-36" y="18" width="72" height="44" rx="6" fill="#0E1B2E"/><text x="0" y="50" font-family="Inter,sans-serif" font-weight="900" font-size="26" fill="#7CFFB0" text-anchor="middle">${(1.99 + 0.5 * (Math.sin(t * 2 + x) > 0.6 ? 1 : 0)).toFixed(2).replace('.', ',')}</text><rect x="44" y="60" width="16" height="60" rx="6" fill="#0B6E4F"/></g>`).join('')}
   </g>
   <g transform="translate(860 760)"><rect x="-150" y="0" width="300" height="170" fill="#F2E8D5"/><rect x="-150" y="-10" width="300" height="24" fill="#7A2E3A"/>
     <rect x="-120" y="40" width="110" height="90" fill="#FFD98A" opacity="${0.8 + 0.2 * Math.sin(t * 3)}"/><rect x="10" y="40" width="110" height="130" fill="#FFE3A3"/>
     <rect x="-110" y="-70" width="220" height="56" rx="10" fill="#0B2343"/><text x="0" y="-31" font-family="Inter,sans-serif" font-weight="900" font-size="34" fill="#FFD45C" text-anchor="middle" opacity="${blink}">CAFÉ · 24H</text>
     <g transform="translate(-60 ${60 - ((t * 20) % 30)})" opacity=".6"><path d="M0 0 q 10 -15 0 -30" stroke="#fff" stroke-width="4" fill="none"/></g></g>
   <g transform="translate(150 700)"><rect x="-6" y="0" width="12" height="230" fill="#8A93A3"/><rect x="-80" y="-90" width="160" height="96" rx="12" fill="#0B6E4F"/><text x="0" y="-50" font-family="Inter,sans-serif" font-weight="900" font-size="30" fill="#fff" text-anchor="middle">ÁREA DE</text><text x="0" y="-14" font-family="Inter,sans-serif" font-weight="900" font-size="30" fill="#fff" text-anchor="middle">SERVIÇO</text></g>
   ${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 140 + 20}" y="1500" width="90" height="12" fill="#E9E2C9" opacity=".7"/>`).join('')}
   <rect y="1700" width="1080" height="220" fill="#30343C"/>`,
   `<linearGradient id="ask" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1630"/><stop offset=".45" stop-color="#1E3258"/><stop offset="1" stop-color="#3B4C70"/></linearGradient>`);
}

function leziriaSVG(t = 0) {
  let cars = '';
  for (let i = 0; i < 7; i++) { const x = ((t * (180 + i * 25) + i * 200) % 1300) - 110; cars += `<g transform="translate(${i % 2 ? 1080 - x : x} ${i % 2 ? 772 : 784})"><rect x="-22" y="-10" width="44" height="14" rx="5" fill="${['#C8202C', '#F2F2F2', '#1F4E8C', '#F3C969'][i % 4]}"/></g>`; }
  let birds = '';
  for (let i = 0; i < 5; i++) { const x = ((t * 40 + i * 230) % 1300) - 100, y = 560 + i * 26 + Math.sin(t * 2 + i) * 14, f = Math.sin(t * 6 + i) * 12;
    birds += `<path d="M${x - 26} ${y - f} Q ${x - 10} ${y - 8} ${x} ${y} Q ${x + 10} ${y - 8} ${x + 26} ${y - f}" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round"/>`; }
  const pillars = Array.from({ length: 16 }, (_, i) => `<rect x="${i * 72 + 10}" y="790" width="18" height="${120 + (i % 3) * 8}" fill="#8C7B70"/>`).join('');
  return W(`<rect width="1080" height="1920" fill="url(#lsk)"/>
   <circle cx="760" cy="640" r="110" fill="#FFD27A"/><circle cx="760" cy="640" r="160" fill="#FFB65C" opacity=".25"/>
   <g opacity=".85">${[0, 1, 2].map(i => { const x = ((t * 14 + i * 420) % 1400) - 200; return `<ellipse cx="${x}" cy="${430 + i * 60}" rx="150" ry="26" fill="#F9C9A3"/><ellipse cx="${x + 70}" cy="${418 + i * 60}" rx="90" ry="22" fill="#FBD7B8"/>`; }).join('')}</g>
   ${birds}
   <path d="M0 760 L1080 760 L1080 800 L0 800 Z" fill="#6E5B57"/>
   <rect y="752" width="1080" height="10" fill="#B9A89C"/>${cars}
   ${pillars}
   <rect y="900" width="1080" height="140" fill="#D89A6A"/>
   <path d="M0 960 Q 270 930 540 965 T 1080 950 L1080 1040 L0 1040 Z" fill="#E8B07D" opacity=".9"/>
   ${Array.from({ length: 6 }, (_, i) => `<rect x="${((i * 200 - t * 30) % 1200 + 1200) % 1200 - 100}" y="${975 + (i % 3) * 18}" width="${60 + i * 8}" height="4" fill="#FFE2B0" opacity=".7"/>`).join('')}
   <rect y="1040" width="1080" height="880" fill="#7A9A4A"/>
   ${Array.from({ length: 9 }, (_, i) => `<rect y="${1080 + i * 95}" width="1080" height="44" fill="${i % 2 ? '#6C8C3E' : '#86A855'}"/>`).join('')}
   ${[150, 930].map((x, j) => `<g transform="translate(${x} ${1060 + j * 10}) rotate(${Math.sin(t * 1.5 + j) * 2})"><rect x="-8" y="-180" width="16" height="190" fill="#5B4636"/><circle cx="0" cy="-200" r="70" fill="#4E7A3A"/><circle cx="-40" cy="-170" r="50" fill="#5E8C46"/><circle cx="40" cy="-170" r="50" fill="#5E8C46"/></g>`).join('')}
   <g transform="translate(860 1120)"><path d="M-60 0 Q 0 -40 60 0 Z" fill="#F4F1EA"/><circle cx="50" cy="-30" r="12" fill="#F4F1EA"/><path d="M58 -32 l26 4 l-26 4 Z" fill="#E8A93A"/><rect x="-10" y="0" width="4" height="${30 + Math.sin(t * 3) * 3}" fill="#333"/></g>`,
   `<linearGradient id="lsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E7FB6"/><stop offset=".5" stop-color="#F0A77C"/><stop offset="1" stop-color="#FFD9A0"/></linearGradient>`);
}

function alcobacaSVG(t = 0) {
  const win = (x, y, w, h, i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="#FFD98A" opacity="${0.55 + 0.45 * (Math.sin(t * 0.8 + i * 1.7) > -0.3 ? 1 : 0.2)}"/>`;
  let pigeons = '';
  for (let i = 0; i < 4; i++) { const x = 180 + i * 220 + Math.sin(t * 1.2 + i) * 30, hop = Math.abs(Math.sin(t * 4 + i)) * 14;
    pigeons += `<g transform="translate(${x} ${1270 - hop})"><ellipse rx="26" ry="15" fill="#7D8794"/><circle cx="${i % 2 ? 22 : -22}" cy="-14" r="10" fill="#6A7480"/><path d="M${i % 2 ? 30 : -30} -14 l${i % 2 ? 9 : -9} 3 l${i % 2 ? -9 : 9} 3 Z" fill="#E8A93A"/></g>`; }
  const flag = Math.sin(t * 4) * 10;
  return W(`<rect width="1080" height="1920" fill="url(#mbk)"/>
   ${Array.from({ length: 25 }, (_, i) => `<circle cx="${(i * 211) % 1080}" cy="${20 + (i * 59) % 300}" r="2" fill="#fff" opacity="${0.3 + 0.4 * Math.abs(Math.sin(t + i))}"/>`).join('')}
   <g fill="#E7DCC6">
     <rect x="120" y="470" width="200" height="560"/><rect x="760" y="470" width="200" height="560"/>
     <path d="M120 470 L220 360 L320 470 Z"/><path d="M760 470 L860 360 L960 470 Z"/>
     <rect x="320" y="560" width="440" height="470"/><path d="M320 560 Q 540 430 760 560 Z"/>
   </g>
   <g transform="translate(860 360)"><rect x="-2" y="-80" width="4" height="80" fill="#5A4A3A"/><path d="M2 -78 q 30 ${-6 + flag} 60 0 q -30 ${6 + flag} -60 14 Z" fill="#C8202C"/></g>
   <circle cx="220" cy="400" r="5" fill="#5A4A3A"/>
   ${win(190, 560, 60, 110, 1)}${win(830, 560, 60, 110, 2)}${win(190, 760, 60, 110, 3)}${win(830, 760, 60, 110, 4)}
   <circle cx="540" cy="640" r="70" fill="#FFD98A" opacity="${0.7 + 0.3 * Math.sin(t * 1.3)}"/><circle cx="540" cy="640" r="70" fill="none" stroke="#C9B48E" stroke-width="10"/>
   ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="540" y1="640" x2="${540 + 66 * Math.cos(i * Math.PI / 4)}" y2="${640 + 66 * Math.sin(i * Math.PI / 4)}" stroke="#C9B48E" stroke-width="5"/>`).join('')}
   <path d="M470 1030 L470 820 Q 540 750 610 820 L610 1030 Z" fill="#5B3A24"/><path d="M490 1030 L490 830 Q 540 780 590 830 L590 1030 Z" fill="#6E4A30"/>
   ${[350, 410, 670, 730].map(x => `<rect x="${x - 10}" y="760" width="20" height="270" fill="#D5C7AC"/>`).join('')}
   <rect y="1030" width="1080" height="890" fill="#CFC3AE"/>
   ${Array.from({ length: 12 }, (_, r) => Array.from({ length: 10 }, (_, c) => `<rect x="${c * 112 + (r % 2) * 56 - 20}" y="${1050 + r * 72}" width="100" height="60" rx="8" fill="${(r + c) % 3 ? '#C4B79F' : '#D9CEB8'}"/>`).join('')).join('')}
   ${[60, 1020].map((x, j) => `<g transform="translate(${x} 1080)"><rect x="-6" y="-250" width="12" height="250" fill="#2E3440"/><circle cx="0" cy="-262" r="${22 + Math.sin(t * 3 + j) * 2}" fill="#FFE6A8"/><circle cx="0" cy="-262" r="50" fill="#FFE6A8" opacity=".25"/></g>`).join('')}
   ${pigeons}`,
   `<linearGradient id="mbk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E2A55"/><stop offset=".55" stop-color="#6B5A8E"/><stop offset="1" stop-color="#E9A27A"/></linearGradient>`);
}
