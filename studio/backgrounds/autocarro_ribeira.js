// 2026-12-29 19:00 O Urso responde #33 Parte 2: autocarroSVG (inside a yellow city bus by day: yellow grab poles, swinging hand straps, a red STOP button that lights up, a blinking ticket validator, blue seats and side windows with a city street scrolling past), ribeiraSVG (Lisbon riverside promenade at sunset in the style of Ribeira das Naus: wide stone steps into the river, gentle waves, a ferry gliding across, a suspension bridge silhouette, a row of parked green shared e-scooters with blinking lights and gulls)
const WB2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function autocarroSVG(t = 0) {
  const sh = ((t * 260) % 700);
  let city = '';
  for (let i = -1; i < 5; i++) { const x = i * 300 - sh % 300; const h = 180 + ((i * 7 + Math.floor((t * 260) / 300)) % 3) * 50;
    city += `<rect x="${x}" y="${900 - h}" width="260" height="${h}" fill="${['#F2C9A0', '#E8A87C', '#F7E2B5'][(i + 3 + Math.floor((t * 260) / 300)) % 3]}"/>`;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) city += `<rect x="${x + 30 + c * 75}" y="${900 - h + 25 + r * 55}" width="40" height="34" fill="#5E8DB3"/>`; }
  const sway = Math.sin(t * 2.2) * 6;
  const strap = x => `<g transform="translate(${x} 430) rotate(${sway})"><line x1="0" y1="0" x2="0" y2="80" stroke="#333" stroke-width="6"/><path d="M-22 80 A22 22 0 1 0 22 80" fill="none" stroke="#333" stroke-width="10"/></g>`;
  const stopOn = Math.floor(t * 1.5) % 2;
  return WB2(`<rect width="1080" height="1920" fill="#D9DCE0"/>
   <rect x="0" y="380" width="1080" height="40" fill="#B8BCC2"/>
   <rect x="0" y="420" width="1080" height="20" fill="#FFD100"/>
   <clipPath id="win"><rect x="40" y="580" width="1000" height="320" rx="20"/></clipPath>
   <g clip-path="url(#win)"><rect x="40" y="580" width="1000" height="320" fill="#BFE3F7"/>${city}<rect x="40" y="860" width="1000" height="40" fill="#777"/></g>
   ${[40, 370, 700].map(x => `<rect x="${x}" y="580" width="340" height="320" rx="20" fill="none" stroke="#2B2F36" stroke-width="18"/>`).join('')}
   ${strap(200)}${strap(450)}${strap(700)}${strap(950)}
   <rect x="0" y="900" width="1080" height="420" fill="#C7CBD1"/>
   ${[60, 330, 600].map(x => `<g transform="translate(${x} 960)"><rect width="220" height="150" rx="24" fill="#1E5AA8"/><rect y="150" width="220" height="140" rx="20" fill="#174A8C"/><rect x="20" y="20" width="180" height="20" rx="8" fill="#3E7BCB"/></g>`).join('')}
   <rect x="290" y="420" width="22" height="1500" fill="#FFD100"/><rect x="800" y="420" width="22" height="1500" fill="#FFD100"/>
   <g transform="translate(820 960)"><rect x="0" y="0" width="150" height="210" rx="16" fill="#2B2F36"/><rect x="18" y="22" width="114" height="70" rx="8" fill="${Math.sin(t * 4) > 0 ? '#7CF29B' : '#2FA36B'}"/><text x="75" y="66" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#0B2343">VALIDAR</text><rect x="30" y="120" width="90" height="60" rx="10" fill="#444"/></g>
   <g transform="translate(320 1130)"><circle r="34" fill="${stopOn ? '#FF3B3B' : '#8E1B1B'}"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="22" fill="#fff">STOP</text></g>
   <rect x="0" y="1320" width="1080" height="600" fill="#5A5F68"/>
   ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${i * 160}" y="1320" width="80" height="600" fill="#50555E"/>`).join('')}
   <rect x="0" y="1320" width="1080" height="16" fill="#3E4249"/>`);
}
function ribeiraSVG(t = 0) {
  let waves = ''; for (let r = 0; r < 6; r++) { let d = `M0 ${880 + r * 50}`; for (let x = 0; x <= 1080; x += 60) d += ` L${x} ${880 + r * 50 + Math.sin(x / 70 + t * 2 + r) * 6}`; waves += `<path d="${d}" fill="none" stroke="#FFD9A8" stroke-width="4" opacity="${0.5 - r * 0.06}"/>`; }
  const fx = ((t * 40) % 1500) - 300;
  const gull = (x, y, k) => { const f = Math.sin(t * 7 + k) * 10; return `<path d="M${x - 22} ${y + f} Q${x - 10} ${y - 10} ${x} ${y} Q${x + 10} ${y - 10} ${x + 22} ${y + f}" fill="none" stroke="#3A2A3A" stroke-width="5"/>`; };
  const scooter = (x, k) => `<g transform="translate(${x} 1240)"><line x1="0" y1="0" x2="20" y2="-160" stroke="#1F7A4D" stroke-width="12"/><line x1="0" y1="-160" x2="40" y2="-160" stroke="#222" stroke-width="10"/><rect x="0" y="-10" width="120" height="20" rx="8" fill="#2FA36B"/><circle cx="0" cy="16" r="20" fill="#222"/><circle cx="120" cy="16" r="20" fill="#222"/><circle cx="26" cy="-140" r="8" fill="${Math.floor(t * 2 + k) % 2 ? '#7CF29B' : '#1F7A4D'}"/></g>`;
  return WB2(`<rect width="1080" height="880" fill="url(#sun)"/>
   <circle cx="760" cy="760" r="110" fill="#FFD36B" opacity=".95"/>
   <path d="M0 830 L120 820 L120 700 L140 700 L140 820 L900 820 L900 690 L920 690 L920 820 L1080 820 L1080 840 L0 840 Z" fill="#7A3B3B" opacity=".8"/>
   <path d="M130 700 Q520 860 910 690" fill="none" stroke="#7A3B3B" stroke-width="6" opacity=".8"/>
   ${[...Array(14)].map((_, i) => { const x = 160 + i * 52; const y = 700 + 160 * (1 - Math.pow((x - 520) / 390, 2)) * 0.75; return `<line x1="${x}" y1="${y}" x2="${x}" y2="820" stroke="#7A3B3B" stroke-width="2" opacity=".7"/>`; }).join('')}
   <rect x="0" y="840" width="1080" height="340" fill="#E08A5A"/>${waves}
   <g transform="translate(${fx} 930)"><rect x="0" y="0" width="220" height="44" rx="12" fill="#F4F4F4"/><rect x="30" y="-36" width="150" height="40" rx="8" fill="#F4F4F4"/>${[0, 1, 2, 3].map(j => `<rect x="${42 + j * 34}" y="-28" width="22" height="20" fill="#5E8DB3"/>`).join('')}<rect x="0" y="30" width="220" height="14" fill="#C8202C"/></g>
   ${gull(200, 520, 0)}${gull(300, 560, 2)}${gull(880, 600, 4)}
   ${[0, 1, 2, 3].map(i => `<rect x="0" y="${1180 + i * 40}" width="1080" height="40" fill="${i % 2 ? '#D9CDB4' : '#CDBF A3'.replace(' ', '')}"/>`).join('')}
   <rect x="0" y="1340" width="1080" height="580" fill="#E9DEC6"/>
   ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="${i * 150}" y1="1340" x2="${i * 150 - 80}" y2="1920" stroke="#D6C9AC" stroke-width="4"/>`).join('')}
   ${scooter(820, 0)}${scooter(940, 1)}`,
   `<linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B3A73"/><stop offset=".45" stop-color="#C9628A"/><stop offset="1" stop-color="#FFB36B"/></linearGradient>`);
}
