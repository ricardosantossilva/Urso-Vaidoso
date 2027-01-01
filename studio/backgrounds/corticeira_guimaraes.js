// 2027-01-01 19:00 O Urso responde #36 Parte 2: corticeiraSVG (cork factory floor (fábrica de cortiça) in the Santa Maria da Feira style with tall stacks of cork planks, a moving conveyor belt of cork stoppers, a steaming boiling vat, a swinging yellow factory lamp and a blue 'CORTIÇA' wall sign with a blinking 'TAXA 15% · ATÉ 50.000 €' board), guimaraesSVG (Guimarães-style medieval old town square at dusk with granite arcades, flower balconies, flickering wall lanterns, a castle keep on the hill with a waving flag and twinkling first stars). Reuses carpintariaSVG from reuniao_carpintaria.js for continuity.
const WC = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function corticeiraSVG(t = 0) {
  const lamp = Math.sin(t * 1.4) * 7;
  const blink = Math.sin(t * 5) > 0 ? '#FFD45C' : '#FFF3B0';
  let stacks = '';
  [60, 250].forEach((x, s) => { for (let i = 0; i < 9; i++) stacks += `<rect x="${x + (i % 2) * 10}" y="${1120 - i * 52}" width="160" height="48" rx="10" fill="${i % 2 ? '#B7794A' : '#C98B58'}" stroke="#8A5530" stroke-width="4"/>`; });
  let belt = '';
  for (let i = 0; i < 12; i++) { const x = ((i * 90 + t * 120) % 1080); belt += `<rect x="${x}" y="1118" width="40" height="52" rx="12" fill="#D9A46C" stroke="#8A5530" stroke-width="3"/>`; }
  const steam = [0, 1, 2].map(i => { const p = (t * 0.5 + i / 3) % 1; return `<circle cx="${880 + Math.sin(p * 6 + i) * 30}" cy="${960 - p * 380}" r="${30 + p * 50}" fill="#fff" opacity="${0.45 * (1 - p)}"/>`; }).join('');
  return WC(`<rect width="1080" height="1920" fill="#8FA3AE"/>
  ${Array.from({ length: 6 }, (_, i) => `<rect x="${i * 180 + 20}" y="40" width="140" height="120" fill="#CFE3EE" stroke="#5E6F79" stroke-width="8"/>`).join('')}
  <rect x="470" y="400" width="560" height="100" rx="14" fill="#123C74"/><text x="750" y="468" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="58" letter-spacing="8" fill="#fff">CORTIÇA</text>
  <rect x="500" y="530" width="500" height="200" rx="12" fill="#111"/>
  <text x="750" y="610" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="54" fill="${blink}">TAXA 15%</text>
  <text x="750" y="685" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="44" fill="#6FE3C0">ATÉ 50.000 €</text>
  <g transform="translate(700 60) rotate(${lamp})"><line x1="0" y1="0" x2="0" y2="230" stroke="#333" stroke-width="6"/><path d="M-70 280 Q0 200 70 280 Z" fill="#E0A030"/><path d="M-50 284 L-200 800 L200 800 L50 284 Z" fill="#FFF3B0" opacity=".14"/></g>
  ${stacks}
  <rect x="780" y="960" width="220" height="200" rx="20" fill="#5E6F79"/><ellipse cx="890" cy="960" rx="110" ry="26" fill="#4A3A2A"/>${steam}
  <rect x="0" y="1170" width="1080" height="750" fill="#6E7C84"/>
  <rect x="0" y="1160" width="1080" height="14" fill="#2B3440"/>${belt}
  ${Array.from({ length: 12 }, (_, i) => `<circle cx="${i * 90 + 45 - (t * 120) % 90}" cy="1182" r="12" fill="#2B3440"/>`).join('')}`);
}

function guimaraesSVG(t = 0) {
  const flag = Math.sin(t * 4) * 10;
  let stars = ''; for (let i = 0; i < 18; i++) { const o = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.7 + i)); stars += `<circle cx="${(i * 197) % 1060 + 10}" cy="${(i * 83) % 330 + 20}" r="4" fill="#fff" opacity="${o}"/>`; }
  let houses = '';
  const cols = ['#E7D3B0', '#D9A46C', '#F1E4C8', '#C98B70', '#E8C98A'];
  for (let i = 0; i < 5; i++) { const x = i * 216; houses += `<rect x="${x}" y="560" width="216" height="620" fill="${cols[i]}" stroke="#7A6450" stroke-width="4"/>`;
    for (let r = 0; r < 2; r++) houses += `<rect x="${x + 50}" y="${620 + r * 170}" width="116" height="110" fill="${Math.sin(t * 0.8 + i + r) > -0.3 ? '#FFE9A0' : '#5B4A3A'}"/><rect x="${x + 36}" y="${730 + r * 170}" width="144" height="16" fill="#3A2E22"/>${[0, 1, 2].map(k => `<circle cx="${x + 60 + k * 48}" cy="${724 + r * 170 + Math.sin(t * 2 + k) * 2}" r="12" fill="${k % 2 ? '#E2365B' : '#F08CA8'}"/>`).join('')}`;
    houses += `<path d="M${x + 20} 1180 v-160 a88 88 0 0 1 176 0 v160 z" fill="#8F8578"/><path d="M${x + 40} 1180 v-150 a68 68 0 0 1 136 0 v150 z" fill="#3B2E24"/>`;
  }
  const lant = [108, 540, 972].map(x => { const f = 0.75 + 0.25 * Math.sin(t * 9 + x); return `<g transform="translate(${x} 990)"><rect x="-6" y="-60" width="12" height="40" fill="#222"/><rect x="-22" y="-20" width="44" height="60" rx="6" fill="#222"/><rect x="-16" y="-14" width="32" height="48" fill="#FFD45C" opacity="${f}"/><circle r="90" cy="10" fill="#FFD45C" opacity="${0.12 * f}"/></g>`; }).join('');
  return WC(`<defs><linearGradient id="gsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2A55"/><stop offset=".7" stop-color="#C96A6A"/><stop offset="1" stop-color="#F2B36B"/></linearGradient></defs>
  <rect width="1080" height="1920" fill="url(#gsk)"/>${stars}
  <path d="M0 560 Q300 420 540 470 Q800 420 1080 520 V560 H0 Z" fill="#4A5A3A"/>
  <g transform="translate(720 300)"><rect x="-60" y="0" width="120" height="180" fill="#8D8A80"/>${[-60, -30, 0, 30].map(x => `<rect x="${x}" y="-20" width="20" height="24" fill="#8D8A80"/>`).join('')}<rect x="-6" y="-120" width="6" height="110" fill="#333"/><path d="M0 -120 q30 ${-10 + flag / 2} 60 0 q-30 ${10 - flag / 2} -60 30 z" fill="#2FA36B"/><path d="M0 -120 q18 ${-6 + flag / 3} 24 0 v30 q-12 0 -24 0 z" fill="#C8202C"/></g>
  ${houses}${lant}
  <rect x="0" y="1180" width="1080" height="740" fill="#8F8A7E"/>
  ${Array.from({ length: 60 }, (_, i) => `<rect x="${(i % 10) * 108 + ((Math.floor(i / 10)) % 2) * 54}" y="${1180 + Math.floor(i / 10) * 120}" width="100" height="112" rx="10" fill="#9E998C"/>`).join('')}`);
}
