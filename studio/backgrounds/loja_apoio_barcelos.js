// 2026-12-30 11:00 O Urso responde #34 Parte 1: lojaSVG (telecom operator shop with phones on display stands, a blinking red 'NOVOS PREÇOS · JAN' board, a ticket number display and a glass door with passers-by), apoioSVG (customer service call centre with rows of desks and headsets, a big 'TEMPO DE ESPERA' board with a ticking minute counter, a flashing 'EM ESPERA' light and a rotating ceiling fan), barcelosSVG (Barcelos-style medieval stone bridge over the Cávado river at sunset with a granite tower, a church, flowing water with ripples, a pottery stall with colourful painted roosters and flying birds)
const WB = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function lojaSVG(t = 0) {
  const blink = Math.sin(t * 6) > 0;
  const walkX = ((t * 160) % 1400) - 200;
  let floor = ''; for (let i = 0; i < 12; i++) floor += `<line x1="${i * 100 - 100}" y1="1920" x2="${540 + (i * 100 - 640) * 0.35}" y2="1300" stroke="#D9D2C6" stroke-width="4"/>`;
  const phone = (x, y, c, k) => { const glow = 0.6 + 0.4 * Math.sin(t * 2 + k); return `<g transform="translate(${x} ${y})"><rect x="-40" y="0" width="80" height="150" rx="14" fill="#1B2430"/><rect x="-33" y="10" width="66" height="122" rx="8" fill="${c}" opacity="${glow}"/><circle cx="0" cy="142" r="4" fill="#556"/></g>`; };
  const stand = (x, k) => `<g transform="translate(${x} 1000)"><rect x="-130" y="160" width="260" height="140" rx="14" fill="#F4F6F8"/><rect x="-130" y="150" width="260" height="22" rx="8" fill="#0B2343"/>${phone(-70, 0, '#8FD3FF', k)}${phone(0, -10, '#FFB3C7', k + 1)}${phone(70, 0, '#B7F2C4', k + 2)}<text x="0" y="250" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#0B2343">${k ? '5G' : 'FIBRA'}</text></g>`;
  const num = 40 + Math.floor(t / 2) % 9;
  return WB(`<rect width="1080" height="1920" fill="#F2EEE8"/>
   <rect x="0" y="0" width="1080" height="160" fill="#0B2343"/>
   ${[0, 1, 2, 3, 4].map(i => `<rect x="${60 + i * 210}" y="40" width="160" height="16" rx="8" fill="#FFF8E0" opacity="0.9"/>`).join('')}
   <rect x="0" y="1300" width="1080" height="620" fill="#E8E2D8"/>${floor}
   <rect x="60" y="430" width="420" height="560" rx="20" fill="#D8E6F0" stroke="#8AA0B5" stroke-width="10"/>
   <rect x="80" y="450" width="380" height="520" fill="#BFD7E8"/>
   <g transform="translate(${walkX} 0)"><circle cx="0" cy="640" r="36" fill="#6B7C8F"/><rect x="-40" y="680" width="80" height="200" rx="30" fill="#6B7C8F"/></g>
   <rect x="60" y="430" width="420" height="560" rx="20" fill="none" stroke="#8AA0B5" stroke-width="10"/>
   <line x1="270" y1="440" x2="270" y2="980" stroke="#8AA0B5" stroke-width="8"/>
   <rect x="560" y="430" width="460" height="300" rx="20" fill="#14202E"/>
   <text x="790" y="510" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${blink ? '#FF4A55' : '#9B2630'}">NOVOS PREÇOS</text>
   <text x="790" y="590" text-anchor="middle" font-family="Inter" font-weight="900" font-size="64" fill="#FFD45C">· JAN ·</text>
   <text x="790" y="680" text-anchor="middle" font-family="Inter" font-weight="900" font-size="58" fill="${blink ? '#FF4A55' : '#FFFFFF'}">▲ +0,50€</text>
   <rect x="660" y="770" width="260" height="150" rx="16" fill="#1B2430"/>
   <text x="790" y="815" text-anchor="middle" font-family="Inter" font-weight="800" font-size="28" fill="#9FB3C8">SENHA</text>
   <text x="790" y="895" text-anchor="middle" font-family="Inter" font-weight="900" font-size="74" fill="#7CF29B">A${num}</text>
   ${stand(250, 0)}${stand(820, 1)}`);
}

function apoioSVG(t = 0, clean = false) {
  const mins = 47 + Math.floor(t / 1.5);
  const on = Math.sin(t * 5) > 0;
  const fan = t * 200;
  const desk = (x, y, s, k) => { const bob = Math.sin(t * 3 + k) * 4; return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-150" y="80" width="300" height="24" fill="#8A6A4A"/><rect x="-140" y="104" width="16" height="120" fill="#6B5038"/><rect x="124" y="104" width="16" height="120" fill="#6B5038"/>
     <rect x="-80" y="-40" width="160" height="110" rx="8" fill="#1B2430"/><rect x="-70" y="-30" width="140" height="88" fill="${k % 2 ? '#9FE0FF' : '#C8F2D2'}"/><rect x="-14" y="70" width="28" height="12" fill="#333"/>
     <g transform="translate(0 ${bob})"><circle cx="0" cy="-110" r="44" fill="#8C6A52"/><path d="M-50 -115 A50 50 0 0 1 50 -115" stroke="#222" stroke-width="10" fill="none"/><circle cx="-50" cy="-110" r="14" fill="#222"/><circle cx="50" cy="-110" r="14" fill="#222"/><path d="M-50 -100 Q-46 -70 -16 -70" stroke="#222" stroke-width="6" fill="none"/><rect x="-60" y="-66" width="120" height="70" rx="26" fill="#2F6FB0"/></g></g>`; };
  return WB(`<rect width="1080" height="1920" fill="#DDE6EE"/>
   <rect x="0" y="0" width="1080" height="150" fill="#C9D6E2"/>
   <g transform="translate(540 80)"><circle r="14" fill="#555"/>${[0, 120, 240].map(a => `<rect x="-8" y="-95" width="16" height="85" rx="8" fill="#6B7C8F" transform="rotate(${fan + a})"/>`).join('')}</g>
   <rect x="0" y="1250" width="1080" height="670" fill="#B8C4CF"/>
   <rect x="90" y="400" width="900" height="300" rx="22" fill="#14202E"/>
   ${clean ? '' : `<text x="540" y="480" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#9FB3C8">APOIO AO CLIENTE</text>
   <text x="540" y="560" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#FFFFFF">TEMPO DE ESPERA</text>
   <text x="540" y="660" text-anchor="middle" font-family="Inter" font-weight="900" font-size="88" fill="#FFD45C">${mins} MIN</text>`}
   <circle cx="930" cy="450" r="26" fill="${on ? '#FF4A55' : '#6A2026'}"/>
   ${clean ? '' : `<text x="860" y="460" text-anchor="end" font-family="Inter" font-weight="900" font-size="26" fill="${on ? '#FF4A55' : '#6A2026'}">EM ESPERA</text>`}
   ${desk(220, 920, 0.8, 0)}${desk(540, 900, 0.75, 1)}${desk(860, 920, 0.8, 2)}`);
}

function barcelosSVG(t = 0) {
  let ripples = ''; for (let i = 0; i < 9; i++) { const x = ((i * 140 + t * 60) % 1240) - 80; ripples += `<path d="M${x} ${1290 + (i % 3) * 70} q30 -12 60 0 t60 0" stroke="#F7D9A8" stroke-width="6" fill="none" opacity="0.7"/>`; }
  let birds = ''; for (let i = 0; i < 4; i++) { const x = ((t * 70 + i * 260) % 1300) - 100, y = 520 + i * 40 + Math.sin(t * 2 + i) * 14, f = Math.sin(t * 9 + i) * 10; birds += `<path d="M${x - 22} ${y - f} Q${x - 10} ${y - 8} ${x} ${y} Q${x + 10} ${y - 8} ${x + 22} ${y - f}" stroke="#3A2A3A" stroke-width="5" fill="none"/>`; }
  const rooster = (x, c, k) => { const b = Math.sin(t * 3 + k) * 3; return `<g transform="translate(${x} ${1560 + b})"><ellipse cx="0" cy="0" rx="40" ry="34" fill="#111"/><circle cx="30" cy="-40" r="20" fill="#111"/><path d="M22 -62 q6 -14 12 0 q6 -14 12 0" fill="#E0242F"/><path d="M-34 -10 q-30 -40 -6 -60 q10 30 20 40" fill="#111"/><circle cx="-10" cy="-2" r="9" fill="${c}"/><circle cx="12" cy="8" r="7" fill="#FFD45C"/><circle cx="-4" cy="16" r="6" fill="${c}"/><rect x="-22" y="30" width="44" height="14" rx="5" fill="#E0242F"/></g>`; };
  return WB(`<rect width="1080" height="1920" fill="url(#bsky)"/>
   <circle cx="820" cy="${760 + Math.sin(t * 0.4) * 6}" r="110" fill="#FFD27A" opacity="0.95"/>
   <path d="M0 980 L0 860 L120 860 L120 780 L170 780 L170 860 L260 860 L260 980 Z" fill="#7A6A6A"/>
   <rect x="290" y="760" width="110" height="220" fill="#8C7B78"/><path d="M290 760 L345 690 L400 760 Z" fill="#6B5A58"/>
   ${[0, 1, 2, 3].map(i => `<rect x="${300 + i * 26}" y="740" width="16" height="20" fill="#8C7B78"/>`).join('')}
   <rect x="560" y="840" width="300" height="140" fill="#B9A894"/><rect x="620" y="760" width="90" height="220" fill="#A89682"/><path d="M620 760 L665 700 L710 760 Z" fill="#8A3B30"/><circle cx="665" cy="800" r="14" fill="${Math.sin(t * 2) > 0 ? '#FFE9A8' : '#C9B060'}"/>
   <rect x="0" y="980" width="1080" height="70" fill="#8F7F70"/>
   <path d="M0 1050 L1080 1050 L1080 1110 ${[0, 1, 2, 3, 4].map(i => `L${1000 - i * 220} 1110 Q${890 - i * 220} 1010 ${780 - i * 220} 1110`).join(' ')} L0 1110 Z" fill="#9C8B7A"/>
   <rect x="0" y="1110" width="1080" height="330" fill="#5E86A6"/>
   <rect x="0" y="1110" width="1080" height="330" fill="url(#bwater)" opacity="0.6"/>
   ${ripples}${birds}
   <rect x="0" y="1440" width="1080" height="480" fill="#8C7A62"/>
   <rect x="40" y="1600" width="1000" height="40" rx="8" fill="#6B4A32"/>
   <rect x="40" y="1460" width="1000" height="30" fill="#C8202C"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${40 + i * 100}" y="1460" width="50" height="30" fill="#FFF"/>`).join('')}
   ${rooster(160, '#2F6FB0', 0)}${rooster(400, '#2FA36B', 1)}${rooster(680, '#E2365B', 2)}${rooster(920, '#2F6FB0', 3)}`,
    `<linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4E5DA0"/><stop offset="0.5" stop-color="#E88A7A"/><stop offset="0.62" stop-color="#FFC98A"/></linearGradient><linearGradient id="bwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC98A"/><stop offset="1" stop-color="#2E4E6E"/></linearGradient>`);
}
