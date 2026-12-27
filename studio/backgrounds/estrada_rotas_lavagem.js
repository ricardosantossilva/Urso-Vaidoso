// 2026-12-27 11:00 O Urso responde #31 Parte 1
// estradaSVG: Estrada Nacional 2-style winding road through hills in the morning, white-and-red km marker stone, vineyard rows, a small golden car driving the curves, sun and drifting clouds
// rotasSVG: company travel desk (secretaria de deslocações) with a big wall map of Portugal with route pins and an animated dashed route, a clipboard 'MAPA DE DESLOCAÇÕES', a ticking odometer 'KM' counter and a swinging lamp
// lavagemSVG: self-service car wash (lavagem auto) at night with spinning blue brushes, soap bubbles, water spray, a glowing 'LAVAGEM' sign and a golden car in the bay
function ER_W(body, defs = '') { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920"><defs>${defs}</defs>${body}</svg>`; }
function ER_CAR(c1 = '#E8B84A', c2 = '#B88A22') {
  return `<g><path d="M-230 -60 L-200 -150 Q-180 -190 -130 -195 L110 -195 Q160 -190 190 -150 L240 -70 L260 -60 Q275 -55 275 -20 L275 10 L-260 10 L-260 -30 Q-258 -55 -230 -60 Z" fill="${c1}"/>
  <path d="M-170 -150 L-140 -180 L-20 -180 L-20 -110 L-185 -110 Z" fill="#BFE3F5"/><path d="M5 -180 L105 -180 Q140 -175 170 -110 L5 -110 Z" fill="#BFE3F5"/>
  <rect x="-260" y="-30" width="535" height="22" fill="${c2}"/><circle cx="-150" cy="10" r="52" fill="#1B2430"/><circle cx="-150" cy="10" r="22" fill="#C9CED6"/><circle cx="160" cy="10" r="52" fill="#1B2430"/><circle cx="160" cy="10" r="22" fill="#C9CED6"/>
  <rect x="245" y="-60" width="26" height="18" rx="5" fill="#FFF3B0"/></g>`;
}
function estradaSVG(t = 0) {
  let clouds = ''; for (let i = 0; i < 4; i++) { const x = ((t * 22 + i * 330) % 1500) - 250; clouds += `<g opacity=".9"><ellipse cx="${x}" cy="${430 + i * 45}" rx="${120 + i * 18}" ry="34" fill="#fff"/><ellipse cx="${x + 60}" cy="${410 + i * 45}" rx="70" ry="30" fill="#fff"/></g>`; }
  let vines = ''; for (let r = 0; r < 7; r++) { const y = 980 + r * 70; vines += `<path d="M0 ${y} Q270 ${y - 30} 540 ${y} T1080 ${y}" stroke="#4E7A2E" stroke-width="${10 + r * 2}" fill="none" stroke-dasharray="${18 + r * 3} ${10 + r}"/>`; }
  const p = (t * 0.12) % 1; // car along the curve
  const road = 'M -100 1900 C 300 1700 900 1650 700 1450 C 520 1290 200 1250 380 1080 C 520 960 820 960 1180 900';
  const cx = -100 + p * 1200, cy = 1880 - p * 920 + Math.sin(p * 9) * 40;
  return ER_W(`<rect width="1080" height="1920" fill="url(#esky)"/>
   <circle cx="880" cy="${560 - Math.sin(t * 0.3) * 6}" r="80" fill="#FFE08A"/><circle cx="880" cy="560" r="120" fill="#FFE08A" opacity=".25"/>
   ${clouds}
   <path d="M0 820 L150 700 L330 780 L520 660 L700 760 L880 680 L1080 760 L1080 1000 L0 1000 Z" fill="#7FA36A"/>
   <path d="M0 900 Q300 820 560 880 T1080 860 L1080 1920 L0 1920 Z" fill="#9CBF5A"/>
   ${vines}
   <path d="${road}" stroke="#4A4E58" stroke-width="150" fill="none" stroke-linecap="round"/>
   <path d="${road}" stroke="#F4F1E6" stroke-width="8" fill="none" stroke-dasharray="40 40" stroke-dashoffset="${-t * 120}"/>
   <g transform="translate(${cx} ${cy}) scale(.32)">${ER_CAR()}</g>
   <g transform="translate(150 1280)"><rect x="-55" y="0" width="110" height="200" rx="40" fill="#F4F4F0"/><rect x="-55" y="0" width="110" height="60" rx="30" fill="#C8202C"/>
    <text x="0" y="42" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#fff">N2</text>
    <text x="0" y="120" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#1B2430">km</text><text x="0" y="170" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#1B2430">${312 + Math.floor(t / 2) % 9}</text></g>
   <g transform="translate(${960 + Math.sin(t * 1.3) * 4} 1500)"><rect x="-8" y="0" width="16" height="160" fill="#6B4A32"/><circle cx="0" cy="-20" r="70" fill="#3F6B2A"/><circle cx="-40" cy="10" r="50" fill="#4E7A2E"/><circle cx="40" cy="10" r="50" fill="#4E7A2E"/></g>`,
   `<linearGradient id="esky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6EB6E8"/><stop offset="1" stop-color="#CDEAF7"/></linearGradient>`);
}
function rotasSVG(t = 0) {
  const route = 'M 600 760 C 640 840 560 900 590 980 C 620 1060 540 1120 560 1210';
  const pins = [[600, 760], [590, 980], [560, 1210]].map(([x, y], i) => `<g transform="translate(${x} ${y - Math.abs(Math.sin(t * 2 + i)) * 10})"><circle r="20" fill="#C8202C"/><circle r="8" fill="#fff"/><path d="M-12 12 L0 40 L12 12 Z" fill="#C8202C"/></g>`).join('');
  const odo = (1200 + Math.floor(t * 9)).toString().padStart(6, '0');
  return ER_W(`<rect width="1080" height="1920" fill="#E9DFC9"/>
   <rect x="0" y="0" width="1080" height="400" fill="#D8CBB0"/>
   <rect x="0" y="1380" width="1080" height="540" fill="#8C6A4A"/><rect x="0" y="1380" width="1080" height="24" fill="#6B4A32"/>
   <g transform="translate(380 420)"><rect width="460" height="880" rx="10" fill="#6B4A32"/><rect x="18" y="18" width="424" height="844" fill="#CFE8F4"/>
    <path d="M150 60 L330 50 L340 120 L300 200 L320 300 L290 420 L300 560 L260 700 L280 800 L140 810 L120 700 L150 560 L130 420 L160 300 L140 180 Z" fill="#B9D88F" stroke="#5E7F3A" stroke-width="5"/>
    <text x="230" y="845" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#0B2343">PORTUGAL</text></g>
   <path d="${route}" stroke="#C8202C" stroke-width="8" fill="none" stroke-dasharray="20 14" stroke-dashoffset="${-t * 60}"/>
   ${pins}
   <g transform="translate(70 560) rotate(${-4 + Math.sin(t) * 1.5})"><rect width="270" height="380" rx="14" fill="#A0703F"/><rect x="18" y="40" width="234" height="320" fill="#fff"/><rect x="95" y="15" width="80" height="40" rx="8" fill="#8A90A3"/>
    <text x="135" y="85" text-anchor="middle" font-family="Inter" font-weight="900" font-size="20" fill="#0B2343">MAPA DE</text><text x="135" y="110" text-anchor="middle" font-family="Inter" font-weight="900" font-size="20" fill="#0B2343">DESLOCAÇÕES</text>
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="38" y="${140 + i * 34}" width="${120 + (i * 37) % 70}" height="10" rx="4" fill="#9FB3C8"/><rect x="200" y="${140 + i * 34}" width="34" height="10" rx="4" fill="${i === Math.floor(t * 1.5) % 6 ? '#C8202C' : '#9FB3C8'}"/>`).join('')}</g>
   <g transform="translate(860 620)"><rect width="180" height="120" rx="14" fill="#10202E"/><text x="90" y="40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="#FFD45C">KM</text>
    <text x="90" y="92" text-anchor="middle" font-family="monospace" font-weight="700" font-size="38" fill="#7CF29B">${odo}</text></g>
   <g transform="translate(540 0) rotate(${Math.sin(t * 1.2) * 4})"><line x1="0" y1="0" x2="0" y2="60" stroke="#333" stroke-width="5"/><path d="M-80 130 L-45 60 L45 60 L80 130 Z" fill="#2E7D5B"/><ellipse cx="0" cy="132" rx="80" ry="10" fill="#FFF3B0" opacity=".9"/></g>`);
}
function lavagemSVG(t = 0) {
  let bubbles = ''; for (let i = 0; i < 22; i++) { const y = 1350 - ((t * 90 + i * 53) % 700); const x = 300 + (i * 97) % 480 + Math.sin(t * 2 + i) * 20; bubbles += `<circle cx="${x}" cy="${y}" r="${8 + (i % 4) * 5}" fill="#fff" opacity=".55" stroke="#BFE3F5" stroke-width="2"/>`; }
  let drops = ''; for (let i = 0; i < 30; i++) { const y = 560 + ((t * 600 + i * 41) % 500); drops += `<line x1="${330 + (i * 29) % 420}" y1="${y}" x2="${325 + (i * 29) % 420}" y2="${y + 26}" stroke="#9FD8F5" stroke-width="4" opacity=".7"/>`; }
  const brush = (x) => `<g transform="translate(${x} 900)"><rect x="-70" y="-300" width="140" height="600" rx="60" fill="#2F6FB0"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const yy = -280 + ((i * 75 + t * 300) % 600); return `<rect x="-70" y="${yy}" width="140" height="14" fill="#7CC8F2" opacity=".8"/>`; }).join('')}</g>`;
  return ER_W(`<rect width="1080" height="1920" fill="#141B33"/>
   ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<circle cx="${(i * 173) % 1080}" cy="${40 + (i * 37) % 120}" r="2.5" fill="#fff" opacity="${0.3 + 0.7 * Math.abs(Math.sin(t * 1.7 + i))}"/>`).join('')}
   <rect x="120" y="400" width="840" height="110" rx="14" fill="#0B2343"/><text x="540" y="480" text-anchor="middle" font-family="Inter" font-weight="900" font-size="64" letter-spacing="10" fill="#7CC8F2" opacity="${0.75 + 0.25 * Math.sin(t * 4)}">LAVAGEM</text>
   <rect x="160" y="510" width="40" height="900" fill="#C9CED6"/><rect x="880" y="510" width="40" height="900" fill="#C9CED6"/><rect x="160" y="510" width="760" height="40" fill="#E9EEF3"/>
   <rect x="200" y="550" width="680" height="860" fill="#22304F"/>
   ${drops}${brush(260)}${brush(820)}
   <g transform="translate(540 1330) scale(.95)">${ER_CAR()}</g>
   ${bubbles}
   <rect x="0" y="1400" width="1080" height="520" fill="#4A5060"/>${[0, 1, 2, 3].map(i => `<rect x="${i * 290 + 60}" y="1560" width="170" height="14" fill="#FFD45C" opacity=".6"/>`).join('')}
   <ellipse cx="540" cy="1420" rx="420" ry="26" fill="#7CC8F2" opacity=".25"/>`);
}
