// 2026-12-29 11:00 O Urso responde #33 Parte 1: bilheteiraSVG (suburban train station ticket hall with ticket machines, a blinking 'NOVOS PREÇOS · 1 JAN' board, a station clock with moving hands and a train sliding past the arched windows), heliportoSVG (hotel rooftop helipad at night with a golden helicopter with spinning rotor, blinking beacon lights, a flapping wind sock and a city skyline with windows switching on and off)
const WB = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function bilheteiraSVG(t = 0) {
  const trainX = ((t * 340) % 2600) - 1500;
  let tiles = ''; for (let r = 0; r < 8; r++) for (let c = 0; c < 10; c++) if ((r + c) % 2) tiles += `<rect x="${c * 108}" y="${1300 + r * 80}" width="108" height="80" fill="#B9AE9C"/>`;
  const train = `<g transform="translate(${trainX} 0)">${[0, 1, 2].map(i => `<g transform="translate(${i * 520} 0)"><rect x="0" y="560" width="500" height="200" rx="26" fill="#F1F3F5"/><rect x="0" y="690" width="500" height="22" fill="#2F6FB0"/><rect x="0" y="716" width="500" height="10" fill="#FFD45C"/>${[0, 1, 2, 3].map(j => `<rect x="${30 + j * 118}" y="590" width="90" height="70" rx="10" fill="#8FC6E8"/>`).join('')}</g>`).join('')}</g>`;
  const machine = (x, k) => { const on = Math.sin(t * 3 + k * 2) > -0.2; return `<g transform="translate(${x} 820)"><rect x="0" y="0" width="190" height="380" rx="18" fill="#2C5E8F"/><rect x="0" y="0" width="190" height="56" rx="18" fill="#1F4770"/><text x="95" y="38" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#fff">BILHETES</text>
    <rect x="22" y="76" width="146" height="110" rx="8" fill="${on ? '#BDF0FF' : '#7FB9D2'}"/><text x="95" y="122" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="#0B2343">TOQUE</text><text x="95" y="156" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="#0B2343">AQUI</text>
    <rect x="40" y="210" width="110" height="14" rx="7" fill="#10202E"/><rect x="58" y="246" width="74" height="40" rx="6" fill="#10202E"/><rect x="66" y="${262 + (Math.floor(t * 2 + k) % 2) * 4}" width="58" height="8" fill="#FFD45C"/><circle cx="160" cy="300" r="10" fill="${on ? '#7CF29B' : '#2FA36B'}"/></g>`; };
  const ang = t * 6, angH = t * 0.5;
  return WB(`<rect width="1080" height="1920" fill="#EDE3D1"/>
   <rect x="0" y="400" width="1080" height="20" fill="#C9B896"/>
   ${[0, 1, 2].map(i => `<path d="M${60 + i * 340} 900 L${60 + i * 340} 560 A150 150 0 0 1 ${360 + i * 340} 560 L${360 + i * 340} 900 Z" fill="#CFE6F2"/>`).join('')}
   <rect x="0" y="760" width="1080" height="140" fill="#9AA3AE" opacity=".6"/>
   <clipPath id="arc">${[0, 1, 2].map(i => `<path d="M${60 + i * 340} 900 L${60 + i * 340} 560 A150 150 0 0 1 ${360 + i * 340} 560 L${360 + i * 340} 900 Z"/>`).join('')}</clipPath>
   <g clip-path="url(#arc)">${train}</g>
   ${[0, 1, 2].map(i => `<path d="M${60 + i * 340} 900 L${60 + i * 340} 560 A150 150 0 0 1 ${360 + i * 340} 560 L${360 + i * 340} 900 Z" fill="none" stroke="#6B4A32" stroke-width="16"/><line x1="${210 + i * 340}" y1="410" x2="${210 + i * 340}" y2="900" stroke="#6B4A32" stroke-width="8"/>`).join('')}
   <g transform="translate(540 470)"><circle r="62" fill="#fff" stroke="#0B2343" stroke-width="10"/><line x1="0" y1="0" x2="${Math.sin(angH) * 32}" y2="${-Math.cos(angH) * 32}" stroke="#0B2343" stroke-width="8" stroke-linecap="round"/><line x1="0" y1="0" x2="${Math.sin(ang) * 48}" y2="${-Math.cos(ang) * 48}" stroke="#C8202C" stroke-width="5" stroke-linecap="round"/><circle r="6" fill="#0B2343"/></g>
   <rect x="0" y="900" width="1080" height="400" fill="#D8CBB3"/>
   ${machine(40, 0)}${machine(250, 1)}
   <g transform="translate(560 830)"><rect width="480" height="300" rx="16" fill="#10202E" stroke="#C9B896" stroke-width="10"/>
    <text x="240" y="62" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#FFD45C">NOVOS PREÇOS</text>
    <text x="240" y="122" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#fff">1 JAN</text>
    <rect x="60" y="150" width="360" height="70" rx="10" fill="#C8202C" opacity="${0.55 + 0.45 * Math.abs(Math.sin(t * 3))}"/>
    <text x="240" y="200" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#fff">BILHETES ▲</text>
    <text x="240" y="270" text-anchor="middle" font-family="Inter" font-weight="800" font-size="32" fill="#7CF29B">PASSES =</text></g>
   <rect x="0" y="1290" width="1080" height="630" fill="#CFC4B0"/>${tiles}
   <rect x="0" y="1290" width="1080" height="14" fill="#A8977A"/>`);
}
function heliportoSVG(t = 0) {
  let stars = ''; for (let i = 0; i < 30; i++) stars += `<circle cx="${(i * 149) % 1080}" cy="${30 + (i * 53) % 360}" r="${1.4 + (i % 3)}" fill="#fff" opacity="${0.3 + 0.7 * Math.abs(Math.sin(t * 1.4 + i))}"/>`;
  let towers = ''; const tw = [[0, 560, 150], [160, 470, 130], [300, 620, 120], [430, 430, 160], [600, 540, 140], [750, 460, 120], [880, 590, 200]];
  tw.forEach(([x, y, w], k) => { towers += `<rect x="${x}" y="${y}" width="${w}" height="${1000 - y}" fill="${k % 2 ? '#1D2747' : '#232E52'}"/>`;
    for (let r = 0; r < Math.floor((1000 - y) / 55); r++) for (let c = 0; c < Math.floor(w / 40); c++) { const on = Math.sin(k * 7 + r * 3.3 + c * 1.9 + Math.floor(t * 0.9)) > 0.3; if (on) towers += `<rect x="${x + 12 + c * 40}" y="${y + 18 + r * 55}" width="20" height="26" fill="#FFE08A" opacity=".85"/>`; } });
  const beacon = (x, y, k) => `<circle cx="${x}" cy="${y}" r="12" fill="${Math.floor(t * 2 + k) % 2 ? '#FF4A4A' : '#5A1A1A'}"/><circle cx="${x}" cy="${y}" r="30" fill="#FF4A4A" opacity="${Math.floor(t * 2 + k) % 2 ? 0.25 : 0}"/>`;
  const rot = Math.sin(t * 40) * 320;
  const flap = Math.sin(t * 6) * 8;
  return WB(`<rect width="1080" height="1920" fill="url(#ngt)"/>${stars}
   <circle cx="160" cy="470" r="50" fill="#F7F1D2"/><circle cx="182" cy="456" r="47" fill="#151C3C"/>
   ${towers}
   <rect x="0" y="1000" width="1080" height="920" fill="#3B4150"/>
   <rect x="0" y="1000" width="1080" height="30" fill="#565D6E"/>
   <ellipse cx="540" cy="1450" rx="470" ry="190" fill="none" stroke="#FFD45C" stroke-width="18"/>
   <text x="540" y="1530" text-anchor="middle" font-family="Inter" font-weight="900" font-size="230" fill="#F4F4F4" opacity=".75" transform="translate(540 1450) scale(1 .45) translate(-540 -1450)">H</text>
   ${beacon(70, 1050, 0)}${beacon(1010, 1050, 1)}${beacon(70, 1840, 1)}${beacon(1010, 1840, 0)}
   <g transform="translate(980 760)"><rect x="-6" y="0" width="12" height="250" fill="#C9CED6"/><path d="M6 10 L${120} ${20 + flap} L${116} ${60 + flap} L6 50 Z" fill="#FF7A1A"/><path d="M40 13 L44 47 M80 17 L82 56" stroke="#fff" stroke-width="8"/></g>
   <g transform="translate(560 820)">
    <path d="M-200 60 Q-210 -40 -80 -60 L120 -60 Q220 -50 230 40 Q230 110 140 120 L-130 120 Q-200 115 -200 60 Z" fill="#E8B830"/>
    <path d="M-60 -50 L110 -50 Q190 -40 200 30 L-60 30 Z" fill="#9FD0EE"/>
    <rect x="-470" y="10" width="290" height="34" rx="16" fill="#E8B830"/><path d="M-470 -40 L-440 27 L-480 27 Z" fill="#C8202C"/>
    <ellipse cx="-470" cy="0" rx="12" ry="${50 * Math.abs(Math.cos(t * 30))}" fill="#555" opacity=".7"/>
    <rect x="-10" y="-90" width="24" height="30" fill="#555"/>
    <rect x="${-rot / 2 - 10}" y="-100" width="${Math.abs(rot) + 20}" height="14" rx="7" fill="#333" opacity=".85"/>
    <path d="M-150 120 L-160 170 M150 120 L160 170" stroke="#8A90A3" stroke-width="10"/><rect x="-220" y="166" width="440" height="12" rx="6" fill="#8A90A3"/>
    <text x="10" y="100" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#7A4E00">VIP</text></g>`,
   `<linearGradient id="ngt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1030"/><stop offset=".5" stop-color="#2A2D63"/><stop offset="1" stop-color="#4A3E73"/></linearGradient>`);
}
