// O Urso responde #27 Parte 1 (2026-12-23 11:00): saldanhaSVG (city roundabout at night with a rooftop Euribor billboard), creditoSVG (bank loan office with a bouncing SELO stamp), obidosSVG (Óbidos-style walled village street at dusk with a swinging ARRENDA-SE sign)
const W3 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function saldanhaSVG(t = 0) {
  const stars = Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 197) % 1080}" cy="${30 + (i * 83) % 160}" r="${2 + (i % 3)}" fill="#fff" opacity="${0.35 + 0.6 * Math.abs(Math.sin(t * 1.6 + i))}"/>`).join('');
  const tower = (x, w, h, c) => {
    let win = ''; for (let r = 0; r < Math.floor(h / 46); r++) for (let k = 0; k < Math.floor(w / 40); k++) {
      const on = Math.sin(r * 7.3 + k * 3.1 + x + Math.floor(t * 0.7 + r + k) * 1.7) > 0.1;
      win += `<rect x="${x + 12 + k * 40}" y="${1000 - h + 18 + r * 46}" width="22" height="26" fill="${on ? '#FFD982' : '#2A3550'}"/>`; }
    return `<rect x="${x}" y="${1000 - h}" width="${w}" height="${h}" fill="${c}"/>${win}`; };
  // billboard digits flicker
  const pulse = 0.75 + 0.25 * Math.sin(t * 6);
  const ay = Math.sin(t * 3) * 8;
  let cars = ''; for (let i = 0; i < 6; i++) { const x = ((t * 260 + i * 210) % 1400) - 160; const dir = i % 2;
    cars += dir ? `<rect x="${1080 - x}" y="${1188 + (i % 3) * 10}" width="110" height="6" rx="3" fill="#FF4040" opacity=".8"/>` : `<rect x="${x}" y="${1220 + (i % 3) * 10}" width="120" height="6" rx="3" fill="#FFF1B0" opacity=".85"/>`; }
  const bulbs = Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2; const on = (Math.floor(t * 4) + i) % 3 === 0;
    return `<circle cx="${540 + Math.cos(a) * 70 * (1 - (i % 7) / 9)}" cy="${1080 - (i % 7) * 26}" r="7" fill="${on ? '#FFE27A' : ['#E2365B', '#4FC3F7', '#7BD86B'][i % 3]}"/>`; }).join('');
  return W3(`<rect width="1080" height="1920" fill="url(#sky1)"/>${stars}
   <circle cx="930" cy="140" r="46" fill="#FFF6D8" opacity=".9"/>
   ${tower(0, 220, 560, '#1E2944')}${tower(820, 260, 620, '#1B2540')}${tower(560, 200, 380, '#243152')}
   <g transform="translate(250 380)">
     <rect x="0" y="420" width="320" height="200" fill="#28345A"/>
     <rect x="60" y="300" width="14" height="130" fill="#3B4466"/><rect x="246" y="300" width="14" height="130" fill="#3B4466"/>
     <rect x="-20" y="40" width="360" height="270" rx="14" fill="#0B0F1A" stroke="#3B4466" stroke-width="10"/>
     <text x="160" y="100" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#9FB3C8" letter-spacing="4">EURIBOR 12M</text>
     <text x="150" y="210" text-anchor="middle" font-family="Inter" font-weight="900" font-size="104" fill="#FF4B4B" opacity="${pulse}">3,35%</text>
     <g transform="translate(300 ${190 + ay})"><path d="M0 0 L0 -70 M-22 -48 L0 -72 L22 -48" stroke="#FF4B4B" stroke-width="12" fill="none" stroke-linecap="round"/></g>
     <polyline points="10,290 70,280 120,270 170,255 220,240 270,215 320,195" fill="none" stroke="#FF4B4B" stroke-width="6" opacity=".7"/>
   </g>
   <rect y="1000" width="1080" height="920" fill="#2C3346"/>
   <rect y="1170" width="1080" height="90" fill="#3A4258"/>${cars}
   <ellipse cx="540" cy="1110" rx="240" ry="50" fill="#3E5A3E"/>
   <path d="M540 880 L620 1090 L460 1090 Z" fill="#2F7A44"/>${bulbs}
   <path d="M540 858 l9 18 20 3 -14 14 3 20 -18 -9 -18 9 3 -20 -14 -14 20 -3 Z" fill="#FFD45C" transform="rotate(${Math.sin(t * 2) * 8} 540 880)"/>
   ${[120, 960].map(x => `<rect x="${x - 6}" y="900" width="12" height="200" fill="#1A1F2C"/><circle cx="${x}" cy="895" r="22" fill="#FFE7A0" opacity="${0.8 + 0.2 * Math.sin(t * 5 + x)}"/>`).join('')}
   <rect y="1300" width="1080" height="620" fill="#B9AE9A"/>${Array.from({ length: 40 }, (_, i) => `<path d="M${(i * 113) % 1080} ${1330 + (i * 67) % 580} q 20 -14 40 0" stroke="#9C917E" stroke-width="5" fill="none"/>`).join('')}`,
   `<linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0C1430"/><stop offset="1" stop-color="#2B3A6A"/></linearGradient>`);
}

function creditoSVG(t = 0) {
  // bank loan office: window with rain, ticking clock, contract with a bouncing red SELO stamp, calculator blinking 0,6%
  let rain = ''; for (let i = 0; i < 26; i++) { const x = 90 + (i * 47) % 380, y = 440 + ((t * 420 + i * 61) % 360); rain += `<line x1="${x}" y1="${y}" x2="${x - 6}" y2="${y + 26}" stroke="#CFE3F5" stroke-width="3" opacity=".7"/>`; }
  const ang = Math.floor(t) * 6;
  const st = Math.abs(Math.sin(t * 2.4)); const sy = -st * 60;
  const blink = Math.floor(t * 2) % 2 === 0;
  return W3(`<rect width="1080" height="1920" fill="#E8DCC8"/>
   <rect y="0" width="1080" height="390" fill="#D9CAB0"/>
   ${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 90}" y="0" width="45" height="1000" fill="#E1D3BB" opacity=".6"/>`).join('')}
   <g><rect x="70" y="420" width="420" height="400" fill="#7E9AB5"/>
     <rect x="70" y="700" width="420" height="120" fill="#5D7590"/>${[0, 1, 2, 3].map(k => `<rect x="${90 + k * 100}" y="${600 - (k % 2) * 60}" width="70" height="${220 + (k % 2) * 60}" fill="#4E6680"/>`).join('')}
     ${rain}<rect x="62" y="412" width="436" height="416" fill="none" stroke="#FBF5EA" stroke-width="16"/><rect x="272" y="412" width="16" height="416" fill="#FBF5EA"/></g>
   <g transform="translate(800 520)"><circle r="96" fill="#FBF5EA" stroke="#0B2343" stroke-width="12"/>${Array.from({ length: 12 }, (_, i) => `<rect x="-3" y="-84" width="6" height="16" fill="#0B2343" transform="rotate(${i * 30})"/>`).join('')}
     <rect x="-4" y="-56" width="8" height="58" fill="#0B2343" transform="rotate(${Math.floor(t / 5) * 30 + 300})"/><rect x="-3" y="-78" width="6" height="80" fill="#C8202C" transform="rotate(${ang})"/><circle r="8" fill="#0B2343"/></g>
   <rect x="640" y="690" width="320" height="70" rx="10" fill="#0B2343"/><text x="800" y="738" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#FFD45C">CRÉDITO</text>
   <rect y="900" width="1080" height="1020" fill="#7A5A3E"/>
   <rect y="900" width="1080" height="40" fill="#5E4430"/>
   <g transform="translate(560 960) rotate(-4)"><rect x="-150" y="0" width="300" height="190" fill="#FBF5EA" stroke="#C9B48E" stroke-width="4"/>
     <text x="0" y="40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="#0B2343">CONTRATO DE MÚTUO</text>
     ${[0, 1, 2, 3].map(k => `<rect x="-120" y="${62 + k * 24}" width="${230 - (k % 2) * 60}" height="9" rx="4" fill="#B9C6D3"/>`).join('')}</g>
   <g transform="translate(700 ${1000 + sy})"><rect x="-16" y="-110" width="32" height="70" rx="12" fill="#6B4A32"/><circle cy="-120" r="26" fill="#6B4A32"/><rect x="-58" y="-44" width="116" height="40" rx="8" fill="#C8202C"/></g>
   <g opacity="${st < 0.15 ? 1 : 0.85}" transform="translate(700 1050) rotate(-8)"><rect x="-70" y="-26" width="140" height="52" rx="8" fill="none" stroke="#C8202C" stroke-width="6"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#C8202C">SELO</text></g>
   <g transform="translate(250 990)"><rect x="-80" y="-60" width="160" height="200" rx="16" fill="#2E3440"/><rect x="-62" y="-44" width="124" height="50" rx="6" fill="#B8D8A8"/>
     <text x="52" y="-6" text-anchor="end" font-family="Inter" font-weight="900" font-size="34" fill="#1F3F28" opacity="${blink ? 1 : 0.25}">0,6%</text>
     ${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${-56 + c * 40}" y="${20 + r * 36}" width="30" height="26" rx="5" fill="${c === 2 && r === 0 ? '#E8A93A' : '#5B6577'}"/>`).join('')).join('')}</g>
   ${Array.from({ length: 30 }, (_, i) => `<rect x="${(i * 151) % 1080}" y="${1200 + (i * 59) % 700}" width="${60 + (i % 4) * 30}" height="6" rx="3" fill="#6B4E36"/>`).join('')}`);
}

function obidosSVG(t = 0) {
  // walled hilltop village at dusk: crenellated wall and keep, white houses with blue and yellow trims, bougainvillea, flickering lanterns, swinging ARRENDA-SE sign
  const sw = Math.sin(t * 2.2) * 9;
  const house = (x, y, w, h, trim, roof) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#F7F4EC"/><rect x="${x}" y="${y + h - 34}" width="${w}" height="34" fill="${trim}"/><rect x="${x}" y="${y}" width="10" height="${h}" fill="${trim}"/><rect x="${x + w - 10}" y="${y}" width="10" height="${h}" fill="${trim}"/>
     <path d="M${x - 14} ${y} L${x + w / 2} ${y - 60} L${x + w + 14} ${y} Z" fill="${roof}"/>
     <rect x="${x + w * 0.2}" y="${y + 50}" width="${w * 0.22}" height="80" fill="${(Math.floor(t * 0.6 + x) % 3) ? '#FFD982' : '#3E5A74'}" stroke="${trim}" stroke-width="8"/>
     <rect x="${x + w * 0.58}" y="${y + 50}" width="${w * 0.22}" height="80" fill="${(Math.floor(t * 0.6 + x + 1) % 3) ? '#FFD982' : '#3E5A74'}" stroke="${trim}" stroke-width="8"/></g>`;
  const flowers = (cx, cy) => Array.from({ length: 16 }, (_, i) => `<circle cx="${cx + Math.cos(i * 2.4) * (20 + i * 3)}" cy="${cy + Math.sin(i * 2.4) * (14 + i * 2) + Math.sin(t * 2 + i) * 2}" r="${10 + (i % 3) * 3}" fill="${i % 3 ? '#D6337A' : '#B0245F'}"/>`).join('');
  const lantern = (x, y, ph) => `<rect x="${x - 3}" y="${y - 40}" width="6" height="40" fill="#1E1E1E"/><rect x="${x - 16}" y="${y}" width="32" height="44" rx="4" fill="#1E1E1E"/><rect x="${x - 10}" y="${y + 6}" width="20" height="32" fill="#FFD66B" opacity="${0.7 + 0.3 * Math.sin(t * 9 + ph)}"/><circle cx="${x}" cy="${y + 22}" r="40" fill="#FFD66B" opacity=".18"/>`;
  return W3(`<rect width="1080" height="1920" fill="url(#sky3)"/>
   <circle cx="180" cy="430" r="60" fill="#FFB36B" opacity=".9"/>
   ${Array.from({ length: 5 }, (_, i) => `<g transform="translate(${((t * 18 + i * 260) % 1300) - 120} ${130 + (i % 3) * 50})"><ellipse rx="70" ry="18" fill="#F6C6A6" opacity=".55"/></g>`).join('')}
   <g fill="#C9B48E"><rect x="0" y="560" width="1080" height="110"/>${Array.from({ length: 22 }, (_, i) => `<rect x="${i * 50}" y="535" width="30" height="30"/>`).join('')}
     <rect x="760" y="400" width="190" height="270"/>${Array.from({ length: 5 }, (_, i) => `<rect x="${760 + i * 40}" y="374" width="26" height="30"/>`).join('')}</g>
   <rect x="852" y="300" width="5" height="80" fill="#3B3B3B"/><path d="M857 300 q 30 ${8 + Math.sin(t * 5) * 6} 60 0 v 34 q -30 ${-8 + Math.sin(t * 5 + 1) * 6} -60 0 Z" fill="#2F6FB5"/>
   ${house(-20, 720, 300, 330, '#2F6FB5', '#B65A3A')}${house(300, 700, 330, 350, '#E8B93A', '#A84E32')}${house(650, 730, 450, 320, '#2F6FB5', '#B65A3A')}
   ${flowers(250, 760)}${flowers(880, 780)}
   <g transform="translate(470 860) rotate(${sw})"><rect x="-2" y="0" width="4" height="40" fill="#3B3B3B"/><rect x="-120" y="38" width="240" height="96" rx="10" fill="#FBF5EA" stroke="#C8202C" stroke-width="8"/>
     <text y="80" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#C8202C">ARRENDA-SE</text><text y="118" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#0B2343">T1</text></g>
   <rect x="300" y="845" width="340" height="12" fill="#3B3B3B"/>
   ${lantern(60, 900, 0)}${lantern(1020, 920, 2)}
   <rect y="1050" width="1080" height="870" fill="#C8BCA6"/>
   ${Array.from({ length: 60 }, (_, i) => `<ellipse cx="${(i * 89) % 1080}" cy="${1080 + (i * 53) % 840}" rx="${26 + (i % 4) * 6}" ry="14" fill="#B2A58C"/>`).join('')}`,
   `<linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B4C8A"/><stop offset=".6" stop-color="#E7909A"/><stop offset="1" stop-color="#FFC98F"/></linearGradient>`);
}
