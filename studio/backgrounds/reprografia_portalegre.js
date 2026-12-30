// 2026-12-30 19:00 O Urso responde #34 Parte 2: reprografiaSVG (copy shop with a photocopier scanning light, sheets of a 'CONTRATO' sliding out, a big magnifying glass over the small print, a blinking 'CÓPIAS' sign), portalegreSVG (Portalegre-style old town at dusk with a white twin-towered cathedral, whitewashed houses, cork oaks, hills, a rising moon and stars). Also reuses lojaSVG from loja_apoio_barcelos.js.
const WB2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function reprografiaSVG(t = 0) {
  const scan = 470 + ((t * 220) % 300);
  const blink = Math.sin(t * 5) > 0;
  const sheet = ((t * 0.6) % 1);
  const mg = Math.sin(t * 1.4) * 18;
  let shelves = '';
  for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) shelves += `<rect x="${600 + j * 80}" y="${470 + i * 120}" width="60" height="90" rx="4" fill="${['#E7C25A', '#8FB7D9', '#E58C7A', '#9ED3A6', '#F2EEE8'][(i + j) % 5]}"/>`;
  return WB2(`<rect width="1080" height="1920" fill="#EDE5D6"/>
   <rect x="0" y="0" width="1080" height="160" fill="#2C3E50"/>
   <rect x="380" y="40" width="320" height="80" rx="14" fill="#14202E"/>
   <text x="540" y="98" text-anchor="middle" font-family="Inter" font-weight="900" font-size="48" fill="${blink ? '#FFD45C' : '#8A7A3A'}">CÓPIAS</text>
   <rect x="580" y="440" width="440" height="520" rx="10" fill="#B08A62"/>${shelves}
   <rect x="0" y="1250" width="1080" height="670" fill="#CFC3AE"/>
   ${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${i * 216}" y1="1250" x2="${i * 216 - 80}" y2="1920" stroke="#BFB29A" stroke-width="4"/>`).join('')}
   <rect x="60" y="760" width="460" height="380" rx="18" fill="#E9EEF2" stroke="#9AA7B3" stroke-width="6"/>
   <rect x="60" y="700" width="460" height="80" rx="14" fill="#D3DBE2" stroke="#9AA7B3" stroke-width="6"/>
   <rect x="80" y="${700 + 10}" width="420" height="10" fill="#7CF2E0" opacity="0.8" transform="translate(${(scan - 470) * 0.0} 0)"/>
   <rect x="${90 + ((t * 260) % 380)}" y="712" width="22" height="56" fill="#9FFFF0" opacity="0.9"/>
   <rect x="400" y="800" width="90" height="50" rx="8" fill="#1B2430"/><circle cx="470" cy="825" r="10" fill="${blink ? '#2FD06B' : '#1E6A3A'}"/>
   <g transform="translate(${-sheet * 120} ${sheet * 30})"><rect x="40" y="880" width="220" height="150" rx="6" fill="#FFFFFF" stroke="#C8C8C8" stroke-width="3"/><text x="150" y="925" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#0B2343">CONTRATO</text>${[0, 1, 2, 3].map(i => `<rect x="70" y="${945 + i * 18}" width="${160 - i * 15}" height="8" rx="4" fill="#B8C2CC"/>`).join('')}</g>
   <g transform="translate(${820 + mg} 985)"><circle r="90" fill="#DFF3FF" opacity="0.6" stroke="#3A2A1A" stroke-width="16"/><text x="0" y="-8" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#C8202C">letras</text><text x="0" y="24" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#C8202C">pequenas</text><rect x="60" y="60" width="26" height="110" rx="12" fill="#3A2A1A" transform="rotate(-45 60 60)"/></g>`);
}

function portalegreSVG(t = 0) {
  let stars = ''; for (let i = 0; i < 26; i++) { const x = (i * 197) % 1080, y = 420 + (i * 83) % 360; stars += `<circle cx="${x}" cy="${y}" r="${2 + (i % 3)}" fill="#fff" opacity="${0.4 + 0.6 * Math.abs(Math.sin(t * 1.6 + i))}"/>`; }
  const moonY = 640 - Math.min(t * 3, 80);
  const tree = (x, y, s, k) => { const sw = Math.sin(t * 1.2 + k) * 3; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 0 Q-14 -80 0 -120 Q12 -80 10 0 Z" fill="#4A3020"/><g transform="rotate(${sw} 0 -130)"><ellipse cx="0" cy="-160" rx="120" ry="70" fill="#2F4A2A"/><ellipse cx="-60" cy="-140" rx="70" ry="45" fill="#3A5A32"/><ellipse cx="60" cy="-145" rx="70" ry="45" fill="#36552F"/></g></g>`; };
  const win = (x, y, k) => `<rect x="${x}" y="${y}" width="34" height="46" rx="4" fill="${Math.sin(t * 0.8 + k) > -0.3 ? '#FFD98A' : '#5A4E3A'}"/>`;
  const house = (x, w, h, k) => `<g><rect x="${x}" y="${1240 - h}" width="${w}" height="${h}" fill="#F4F1EA"/><rect x="${x}" y="${1240 - h}" width="${w}" height="16" fill="#D9A441"/><rect x="${x}" y="1222" width="${w}" height="18" fill="#D9A441"/>${win(x + 24, 1240 - h + 50, k)}${w > 140 ? win(x + w - 60, 1240 - h + 50, k + 2) : ''}</g>`;
  return WB2(`<rect width="1080" height="1920" fill="url(#psky)"/>${stars}
   <circle cx="200" cy="${moonY}" r="62" fill="#FFF3C4"/><circle cx="222" cy="${moonY - 12}" r="56" fill="#3B3566" opacity="0.15"/>
   <path d="M0 1010 Q180 900 380 960 Q600 880 820 950 Q960 900 1080 940 L1080 1300 L0 1300 Z" fill="#4C4570"/>
   <path d="M0 1080 Q240 1000 520 1060 Q800 1000 1080 1050 L1080 1300 L0 1300 Z" fill="#5E5682"/>
   <g transform="translate(540 0)"><rect x="-170" y="820" width="340" height="300" fill="#F7F4EC"/>
   <rect x="-210" y="700" width="90" height="420" fill="#F7F4EC"/><rect x="120" y="700" width="90" height="420" fill="#F7F4EC"/>
   <path d="M-220 700 L-165 640 L-110 700 Z" fill="#7A3B2E"/><path d="M110 700 L165 640 L220 700 Z" fill="#7A3B2E"/>
   <rect x="-185" y="730" width="40" height="60" rx="20" fill="#3A3048"/><rect x="145" y="730" width="40" height="60" rx="20" fill="#3A3048"/>
   <path d="M-40 1120 L-40 1020 Q0 970 40 1020 L40 1120 Z" fill="#5A3A2A"/>
   <circle cx="0" cy="900" r="34" fill="${Math.sin(t * 2) > 0 ? '#FFE3A0' : '#D8B060'}"/>
   <rect x="-170" y="820" width="340" height="14" fill="#B5B0A4"/></g>
   ${house(0, 180, 200, 0)}${house(190, 130, 160, 1)}${house(760, 150, 180, 2)}${house(920, 160, 220, 3)}
   <rect x="0" y="1240" width="1080" height="680" fill="#C9B48E"/>
   ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${i * 150 - 40} 1920 L${i * 150 + 30} 1240" stroke="#B59E76" stroke-width="5"/>`).join('')}
   ${tree(90, 1380, 1.0, 0)}${tree(990, 1400, 1.1, 2)}`,
   `<linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E1B3A"/><stop offset="0.5" stop-color="#4A3E78"/><stop offset="0.75" stop-color="#C46F7A"/><stop offset="1" stop-color="#F2B279"/></linearGradient>`);
}
