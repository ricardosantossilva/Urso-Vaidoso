// New backgrounds: pracaSVG (shopping centre food court at lunchtime), refeitorioSVG (company canteen with self-service counter), caixaSVG (supermarket checkout with a meal card terminal)
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function pracaSVG(t = 0) {
  const shop = (x, w, c, txt, k) => { const on = (Math.sin(t * 3 + k) > -0.6) ? 1 : 0.35; return `<g transform="translate(${x} 470)"><rect width="${w}" height="330" fill="#2A2F3A"/><rect y="0" width="${w}" height="90" fill="${c}"/><text x="${w / 2}" y="62" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="46" fill="#fff" opacity="${on}">${txt}</text><rect x="20" y="120" width="${w - 40}" height="120" fill="#F7E7C6"/><rect x="20" y="250" width="${w - 40}" height="60" fill="#8A5A3A"/>${[0, 1, 2].map(i => `<circle cx="${50 + i * (w - 100) / 2}" cy="180" r="30" fill="${['#E8A93A', '#D9603B', '#7CB95B'][i]}"/>`).join('')}</g>`; };
  let people = ''; for (let i = 0; i < 4; i++) { const x = ((t * 60 * (i % 2 ? 1 : -1) + i * 300) % 1300 + 1300) % 1300 - 110; people += `<g transform="translate(${x} ${950 + (i % 2) * 30})" opacity=".55"><circle cy="-120" r="30" fill="#5A4A3E"/><rect x="-32" y="-88" width="64" height="120" rx="24" fill="${['#3A6EA5', '#A53A5A', '#4A8A5A', '#8A6A3A'][i]}"/><rect x="-55" y="-40" width="110" height="10" fill="#C9C9C9"/></g>`; }
    return W(`<rect width="1080" height="1920" fill="#E9E2D6"/>
  <rect width="1080" height="420" fill="#CFD8E3"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${i * 190 - 20}" y="0" width="12" height="420" fill="#AFBAC7"/>`).join('')}
  <rect y="120" width="1080" height="14" fill="#AFBAC7"/><ellipse cx="540" cy="60" rx="300" ry="40" fill="#F4F8FC" opacity=".8"/>

  ${shop(20, 330, '#D9603B', 'PIZZA', 0)}${shop(375, 330, '#2B7A78', 'SUSHI', 2)}${shop(730, 330, '#8A3A2A', 'GRELHADOS', 4)}
  <rect y="800" width="1080" height="1120" fill="#DCCFB8"/>${Array.from({ length: 8 }, (_, i) => `<line x1="${i * 160 - 100}" y1="800" x2="${i * 240 - 400}" y2="1920" stroke="#CBBd9F" stroke-width="4"/>`).join('')}
  ${people}
  <g transform="translate(540 835) rotate(${Math.sin(t*1.5)*3})"><line x1="-200" y1="-40" x2="-200" y2="0" stroke="#888" stroke-width="4"/><line x1="200" y1="-40" x2="200" y2="0" stroke="#888" stroke-width="4"/><rect x="-260" y="0" width="520" height="56" rx="12" fill="#0B2343"/><text y="40" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="30" fill="#FFD45C">PRAÇA DA ALIMENTAÇÃO · ${String(12+Math.floor(t/20)).padStart(2,"0")}:${String(58+Math.floor(t)%2).padStart(2,"0")}</text></g>
  ${[[180, 1060], [900, 1080]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="150" ry="40" fill="#F2F2F2"/><rect x="-10" y="0" width="20" height="160" fill="#888"/><rect x="-60" y="-30" width="110" height="18" rx="4" fill="#E0A040"/><circle cx="-20" cy="-50" r="16" fill="#fff"/><path d="M-30 ${-75 - Math.abs(Math.sin(t * 2)) * 14} q 8 -14 0 -28" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/></g>`).join('')}`);
}
function refeitorioSVG(t = 0) {
  let steam = ''; for (let i = 0; i < 4; i++) { const p = ((t * 0.6 + i / 4) % 1); steam += `<path d="M${230 + i * 200} ${820 - p * 160} q 18 -24 0 -48 q -18 -24 0 -48" stroke="#fff" stroke-width="8" fill="none" opacity="${0.7 * (1 - p)}"/>`; }
  const blink = Math.sin(t * 4) > 0 ? '#FFD45C' : '#F2B233';
  return W(`<rect width="1080" height="1920" fill="#F1ECE2"/>
  <rect width="1080" height="700" fill="#DDE7E4"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 92}" y="0" width="90" height="700" fill="${i % 2 ? '#D3E0DC' : '#DDE7E4'}"/>`).join('')}
  <rect x="0" y="0" width="1080" height="40" fill="#9FB3AE"/>${[180, 540, 900].map(x => `<rect x="${x - 110}" y="40" width="220" height="24" rx="6" fill="#fff"/><rect x="${x - 110}" y="64" width="220" height="30" fill="#FFF9D9" opacity="${0.5 + 0.2 * Math.sin(t * 9 + x)}"/>`).join('')}
  <g transform="translate(540 440)"><rect x="-300" y="-60" width="600" height="230" rx="14" fill="#263238"/><text y="-2" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="44" fill="${blink}">EMENTA DO DIA</text><text x="-260" y="60" font-family="Inter,sans-serif" font-weight="700" font-size="34" fill="#fff">Sopa de legumes</text><text x="-260" y="108" font-family="Inter,sans-serif" font-weight="700" font-size="34" fill="#fff">Bacalhau à Brás</text><text x="-260" y="156" font-family="Inter,sans-serif" font-weight="700" font-size="34" fill="#fff">Fruta da época</text></g>
  <rect x="0" y="700" width="1080" height="80" fill="#B9C4C9"/><rect x="0" y="780" width="1080" height="160" fill="#8C979C"/>
  ${[0, 1, 2, 3].map(i => `<g transform="translate(${130 + i * 200} 800)"><rect width="190" height="70" rx="6" fill="#CFD6DA"/><ellipse cx="95" cy="30" rx="80" ry="22" fill="${['#E8A93A', '#7CB95B', '#D9603B', '#F2E3B3'][i]}"/></g>`).join('')}${steam}
  <rect x="0" y="690" width="1080" height="14" fill="#E8F1F4" opacity=".8"/>
  <rect y="940" width="1080" height="980" fill="#E6DCC8"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${(i % 5) * 216}" y="${940 + Math.floor(i / 5) * 120}" width="214" height="118" fill="${(i + Math.floor(i / 5)) % 2 ? '#E0D4BE' : '#E9E0CE'}"/>`).join('')}
  <g transform="translate(${-200 + ((t * 80) % 1500)} 1010)"><rect x="-70" y="-10" width="140" height="16" rx="4" fill="#6E8FA8"/><circle cx="-30" cy="-26" r="18" fill="#fff"/><rect x="10" y="-40" width="26" height="30" rx="4" fill="#C8202C"/></g>`);
}
function caixaSVG(t = 0) {
  const belt = (t * 120) % 80;
  const ok = (t % 1.6) < 0.9;
  return W(`<rect width="1080" height="1920" fill="#F6F3EC"/>
  <rect width="1080" height="560" fill="#F0F0F0"/>${Array.from({ length: 6 }, (_, r) => Array.from({ length: 9 }, (_, c) => `<rect x="${c * 120 + 10}" y="${r * 90 + 20}" width="${70 + (c * 13 + r * 7) % 30}" height="60" rx="6" fill="${['#E8A93A', '#D9603B', '#3A6EA5', '#7CB95B', '#E2365B', '#F2D24B'][(c + r * 2) % 6]}" opacity=".75"/>`).join('')).join('')}
  ${[0, 1, 2, 3, 4, 5].map(r => `<rect x="0" y="${r * 90 + 82}" width="1080" height="10" fill="#B0B6BC"/>`).join('')}
  <rect x="80" y="600" width="920" height="100" rx="16" fill="#0B2343"/><text x="540" y="668" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="54" fill="#fff">CAIXA 3</text><circle cx="160" cy="650" r="20" fill="${ok ? '#2FA36B' : '#1B5A3B'}"/>
  <rect y="700" width="1080" height="1220" fill="#D9D3C6"/>
  <rect x="0" y="880" width="1080" height="160" fill="#3A3F46"/>${Array.from({ length: 16 }, (_, i) => `<rect x="${i * 80 - belt}" y="880" width="6" height="160" fill="#2A2E34"/>`).join('')}
  ${[0, 1, 2].map(i => { const x = ((t * 120 + i * 360) % 1300) - 150; return `<g transform="translate(${x} 860)"><rect x="-50" y="-70" width="100" height="90" rx="8" fill="${['#E8A93A', '#3A6EA5', '#E2365B'][i]}"/><rect x="-40" y="-45" width="80" height="20" fill="#fff" opacity=".8"/></g>`; }).join('')}
  <rect x="0" y="1040" width="1080" height="70" fill="#8E96A0"/>
  <g transform="translate(870 760)"><rect x="-70" y="-110" width="140" height="220" rx="18" fill="#22262C"/><rect x="-55" y="-95" width="110" height="80" rx="6" fill="${ok ? '#2FA36B' : '#DDEBF7'}"/><text y="-48" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="22" fill="#fff">${ok ? 'CARTÃO ✔' : '€ ...'}</text>${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${-45 + c * 32}" y="${5 + r * 30}" width="24" height="22" rx="4" fill="#5A6270"/>`).join('')).join('')}</g>`);
}
