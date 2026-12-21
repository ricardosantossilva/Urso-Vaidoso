// 2026-12-21: empresaSVG (company car park at dawn with a red company hatchback), barcaSVG (Ponte da Barca-style medieval bridge over the Lima at sunset), standSVG (car showroom at night with a golden sports car on a turntable)
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function CAR(c, body2, s = 1, gold = false) {
  return `<g transform="scale(${s})"><path d="M-230 0 L-230 -60 Q-220 -90 -170 -95 L-110 -150 Q-90 -165 -40 -165 L70 -165 Q110 -165 140 -135 L180 -95 Q230 -90 240 -55 L240 0 Z" fill="${c}"/>
  <path d="M-100 -142 L-40 -152 L-40 -100 L-150 -100 Z" fill="#BFE3F5"/><path d="M-25 -152 L65 -152 Q95 -150 120 -100 L-25 -100 Z" fill="#BFE3F5"/>
  <rect x="-230" y="-40" width="470" height="14" fill="${body2}"/>${gold ? `<path d="M-60 -60 L120 -60" stroke="#FFF6C8" stroke-width="6" opacity=".7"/>` : ''}
  <circle cx="-140" cy="0" r="48" fill="#1B2430"/><circle cx="-140" cy="0" r="22" fill="#C9CED6"/><circle cx="150" cy="0" r="48" fill="#1B2430"/><circle cx="150" cy="0" r="22" fill="#C9CED6"/>
  <rect x="222" y="-70" width="22" height="16" rx="4" fill="#FFF3B0"/><rect x="-236" y="-70" width="14" height="16" rx="3" fill="#E0352F"/></g>`;
}
function empresaSVG(t = 0) {
  const sun = 640 - Math.min(80, t * 6);
  let wins = ''; for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { const on = Math.sin(r * 3.1 + c * 1.7 + Math.floor(t * 0.8)) > 0; wins += `<rect x="${250 + c * 95}" y="${440 + r * 95}" width="60" height="62" fill="${on ? '#FFE08A' : '#5B6E8C'}"/>`; }
  let puffs = ''; for (let i = 0; i < 4; i++) { const k = ((t * 0.7 + i / 4) % 1); puffs += `<circle cx="${270 - k * 160}" cy="${1250 - k * 60}" r="${14 + k * 30}" fill="#E8EEF4" opacity="${0.7 - k * 0.7}"/>`; }
  let bulbs = ''; for (let i = 0; i < 9; i++) bulbs += `<circle cx="${900 + Math.sin(i) * (10 + i * 7)}" cy="${830 + i * 30}" r="8" fill="${['#FF5A5A', '#FFD45C', '#5AD1FF'][(i + Math.floor(t * 3)) % 3]}"/>`;
  return W(`<rect width="1080" height="1920" fill="url(#dawn)"/>
   <circle cx="900" cy="${sun}" r="80" fill="#FFD27A" opacity=".9"/>
   <rect x="200" y="380" width="680" height="560" fill="#3A4E6E"/><rect x="200" y="380" width="680" height="40" fill="#2B3B55"/>${wins}
   <rect x="420" y="860" width="240" height="80" fill="#8FC6E8"/><rect x="380" y="400" width="320" height="0" />
   <g transform="translate(900 820)"><path d="M0 0 L-70 240 L70 240 Z" fill="#2F7A45"/><rect x="-12" y="240" width="24" height="40" fill="#6B4A32"/><path d="M0 -24 l8 18 h18 l-14 12 l6 18 l-18 -10 l-18 10 l6 -18 l-14 -12 h18 Z" fill="#FFD45C" transform="translate(0 0) rotate(${Math.sin(t * 2) * 8})"/></g>${bulbs.replace(/cy="(\d+)/g, (m, y) => `cy="${+y - 20}`)}
   <rect y="940" width="1080" height="980" fill="#6E7682"/>
   ${[0, 1, 2, 3, 4].map(i => `<rect x="${60 + i * 220}" y="1000" width="10" height="320" fill="#F4F4F4" transform="skewX(-12)"/>`).join('')}
   <text x="540" y="1460" text-anchor="middle" font-family="Inter" font-weight="900" font-size="64" fill="#F4F4F4" opacity=".55">RESERVADO · EMPRESA</text>
   <rect y="1520" width="1080" height="400" fill="#5B626D"/>
   ${puffs}
   <g transform="translate(540 1290)">${CAR('#C8202C', '#8E1620', 1)}<rect x="-40" y="-90" width="120" height="40" rx="8" fill="#fff"/><text x="20" y="-61" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#0B2343">EMPRESA</text></g>`,
   `<linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2D3E6B"/><stop offset=".35" stop-color="#E7908A"/><stop offset=".5" stop-color="#FFD3A0"/></linearGradient>`);
}
function barcaSVG(t = 0) {
  let arches = ''; const xs = [80, 260, 440, 620, 800, 980];
  xs.forEach((x, i) => { const r = i === 2 || i === 3 ? 90 : 70; arches += `<path d="M${x - r} 1000 A${r} ${r * 1.1} 0 0 1 ${x + r} 1000 Z" fill="#7A9BB0"/>`; });
  let rip = ''; for (let i = 0; i < 14; i++) { const x = (i * 157 + t * 40) % 1180 - 60; rip += `<rect x="${x}" y="${1060 + (i % 5) * 48}" width="${60 + (i % 3) * 30}" height="6" rx="3" fill="#FFE3B5" opacity=".55"/>`; }
  const cx = 1180 - ((t * 120) % 1400);
  let houses = ''; for (let i = 0; i < 6; i++) { const x = 20 + i * 180, h = 120 + (i % 3) * 40; houses += `<rect x="${x}" y="${800 - h}" width="160" height="${h}" fill="#B9AFA0"/><path d="M${x - 10} ${800 - h} L${x + 80} ${740 - h} L${x + 170} ${800 - h} Z" fill="#9E4B32"/><rect x="${x + 30}" y="${830 - h}" width="34" height="44" fill="${Math.sin(t + i) > 0 ? '#FFD27A' : '#5F5A52'}"/><rect x="${x + 96}" y="${830 - h}" width="34" height="44" fill="${Math.cos(t * 1.3 + i) > 0 ? '#FFD27A' : '#5F5A52'}"/>`; }
  let birds = ''; for (let i = 0; i < 4; i++) { const x = (t * 50 + i * 260) % 1200 - 60, y = 470 + i * 40 + Math.sin(t * 3 + i) * 10; birds += `<path d="M${x} ${y} q12 -14 24 0 q12 -14 24 0" stroke="#3B2B3A" stroke-width="5" fill="none"/>`; }
  return W(`<rect width="1080" height="1920" fill="url(#sset)"/>
   <circle cx="540" cy="${600 + Math.sin(t * 0.3) * 6}" r="110" fill="#FFB25C"/>${birds}
   <path d="M0 700 Q200 600 420 680 T1080 650 L1080 820 L0 820 Z" fill="#5E7B5A"/>
   ${houses}
   <rect y="800" width="1080" height="200" fill="#8C8778"/>
   <rect x="0" y="880" width="1080" height="70" fill="#A39E8E"/><rect x="0" y="870" width="1080" height="16" fill="#C2BBA8"/>
   ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 140 + 40}" y="850" width="30" height="24" fill="#C2BBA8"/>`).join('')}
   <g transform="translate(${cx} 870) scale(.32)">${CAR('#2F6FB0', '#1E4B7A')}<rect x="-120" y="-200" width="160" height="40" fill="#E2365B"/><rect x="50" y="-210" width="90" height="50" fill="#2FA36B"/><rect x="-50" y="-215" width="12" height="60" fill="#FFD45C"/></g>
   <rect y="1000" width="1080" height="920" fill="url(#riv)"/>${arches.replace(/fill="#7A9BB0"/g, 'fill="#8C8778"')}
   ${xs.map((x, i) => { const r = i === 2 || i === 3 ? 90 : 70; return `<path d="M${x - r} 1000 A${r} ${r * 1.1} 0 0 0 ${x + r} 1000 Z" fill="#3E5E78" opacity=".55"/>`; }).join('')}
   ${rip}
   <rect y="1560" width="1080" height="360" fill="#7C8F5E"/><path d="M0 1560 Q540 1520 1080 1560" fill="#7C8F5E"/>`,
   `<linearGradient id="sset" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B4B8A"/><stop offset=".3" stop-color="#F08A6A"/><stop offset=".45" stop-color="#FFCB8A"/></linearGradient>
    <linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E5946E"/><stop offset=".5" stop-color="#4E6E8E"/><stop offset="1" stop-color="#2E4560"/></linearGradient>`);
}
function standSVG(t = 0) {
  const a = Math.sin(t * 0.9) * 0.12;
  let spots = ''; [200, 540, 880].forEach((x, i) => { const sw = Math.sin(t * 1.2 + i * 2) * 120; spots += `<path d="M${x} 380 L${x + sw - 160} 1350 L${x + sw + 160} 1350 Z" fill="#FFF6D0" opacity=".14"/><rect x="${x - 30}" y="370" width="60" height="30" rx="6" fill="#2A2A3A"/>`; });
  let tiles = ''; for (let i = 0; i < 8; i++) tiles += `<rect x="${i * 135}" y="1350" width="133" height="570" fill="${i % 2 ? '#2A2D3C' : '#33374A'}"/>`;
  let sparkle = ''; for (let i = 0; i < 7; i++) { const k = (t * 1.5 + i / 7) % 1; sparkle += `<path d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z" fill="#FFF3B0" opacity="${Math.sin(k * Math.PI)}" transform="translate(${300 + (i * 97) % 480} ${1060 + (i * 53) % 160}) scale(${0.6 + k})"/>`; }
  return W(`<rect width="1080" height="1920" fill="#171A2A"/>
   <rect x="40" y="400" width="1000" height="900" fill="#1F2336"/>
   ${[0, 1, 2, 3].map(i => `<rect x="${60 + i * 250}" y="420" width="230" height="560" fill="#0F1A33" stroke="#3A4466" stroke-width="6"/>`).join('')}
   ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<circle cx="${80 + (i * 211) % 940}" cy="${460 + (i * 97) % 480}" r="${3 + (i % 3)}" fill="#FFE08A" opacity="${0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))}"/>`).join('')}
   <rect x="300" y="990" width="480" height="70" rx="12" fill="#C8202C"/><text x="540" y="1040" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#fff" opacity="${0.75 + 0.25 * Math.sin(t * 5)}">STAND · VENDE-SE</text>
   ${tiles}${spots}
   <ellipse cx="540" cy="1360" rx="440" ry="70" fill="#4A4F66"/><ellipse cx="540" cy="1350" rx="420" ry="60" fill="#5E6480"/>
   <g transform="translate(540 1330) scale(${Math.cos(a)} 1)">${CAR('#E8B43A', '#B8861E', 1.4, true)}</g>${sparkle}`);
}
