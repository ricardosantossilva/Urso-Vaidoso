// New backgrounds (1 Dec 2026, pensions +3.4%): correioSVG (old apartment building entrance hall with a wall of brass mailboxes, a letter flapping out of one, flickering ceiling lamp)
// suecaSVG (Lisbon neighbourhood garden with stone card tables under plane trees, falling leaves, a yellow tram passing behind the railings)
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function correioSVG(t = 0) {
  const flick = (Math.sin(t * 23) > 0.93) ? 0.55 : 1;
  let boxes = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    const x = 150 + c * 160, y = 520 + r * 120;
    boxes += `<g transform="translate(${x} ${y})"><rect width="140" height="100" rx="6" fill="#B8893A" stroke="#7A5A22" stroke-width="5"/><rect x="20" y="16" width="100" height="14" rx="5" fill="#5A4218"/><rect x="40" y="50" width="60" height="26" rx="3" fill="#F3E6C4"/><circle cx="118" cy="80" r="6" fill="#5A4218"/></g>`;
  }
  const fl = Math.sin(t * 5) * 8;
  const letter = `<g transform="translate(${150 + 2 * 160 + 70} ${520 + 1 * 120 + 18}) rotate(${-8 + fl})"><rect x="-55" y="-62" width="110" height="70" rx="4" fill="#FFFFFF" stroke="#9AA9BA" stroke-width="3"/><path d="M-55 -62 L0 -22 L55 -62" fill="none" stroke="#9AA9BA" stroke-width="3"/><rect x="18" y="-56" width="28" height="20" fill="#2F6FB0"/></g>`;
  return W(`<rect width="1080" height="1920" fill="#E9DCC3"/>
   <rect y="0" width="1080" height="160" fill="#D8C9AC"/>
   <g opacity="${flick}"><path d="M540 160 L380 470 L700 470 Z" fill="#FFF3C8" opacity=".35"/></g>
   <rect x="530" y="0" width="20" height="120" fill="#5A4A3A"/><ellipse cx="540" cy="140" rx="70" ry="30" fill="#F7E9B8" opacity="${flick}"/><ellipse cx="540" cy="128" rx="80" ry="22" fill="#8A6A40"/>
   <rect y="440" width="1080" height="560" fill="#F4EBD8"/>
   ${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 120}" y="900" width="120" height="120" fill="${i % 2 ? '#2F6FB0' : '#FFFFFF'}"/><circle cx="${i * 120 + 60}" cy="960" r="34" fill="${i % 2 ? '#FFFFFF' : '#2F6FB0'}"/><circle cx="${i * 120 + 60}" cy="960" r="14" fill="${i % 2 ? '#2F6FB0' : '#F2C14E'}"/>`).join('')}
   <rect x="120" y="490" width="840" height="530" rx="10" fill="#6E4F2A"/>
   ${boxes}${letter}
   <rect x="130" y="1000" width="820" height="16" fill="#4E3820"/>
   <rect y="1020" width="1080" height="900" fill="#C9B89A"/>
   ${Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect x="${c * 180 + (r % 2) * 90 - 90}" y="${1020 + r * 150}" width="180" height="150" fill="${(r + c) % 2 ? '#BFAE8E' : '#D6C6A6'}"/>`).join('')).join('')}
   <g transform="translate(940 1250)"><rect x="-40" y="-260" width="80" height="260" fill="#5A7A4A"/><ellipse cx="0" cy="-270" rx="70" ry="40" fill="#6E9A5A"/><path d="M-20 -300 q 20 -${40 + Math.sin(t * 2) * 6} 40 0" stroke="#4E7A3A" stroke-width="8" fill="none"/></g>
   <g transform="translate(110 1300)"><rect x="-30" y="-80" width="60" height="80" rx="8" fill="#8A3A2A"/><text x="0" y="-30" font-size="26" text-anchor="middle" fill="#F4EBD8" font-family="Inter" font-weight="800">R/C</text></g>`);
}
function suecaSVG(t = 0) {
  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-22" y="-40" width="44" height="420" fill="#9C8A6A"/><path d="M-22 60 h44 M-22 160 h44" stroke="#C9B890" stroke-width="10" opacity=".6"/><circle cx="0" cy="-120" r="170" fill="#5E8F3E"/><circle cx="-130" cy="-40" r="120" fill="#6FA34A"/><circle cx="130" cy="-50" r="125" fill="#567F38"/></g>`;
  const tx = 1300 - ((t * 160) % 2000);
  const tram = `<g transform="translate(${tx} 830)"><rect x="0" y="-150" width="420" height="150" rx="22" fill="#F2C318"/><rect x="0" y="-40" width="420" height="40" fill="#E0E0D8"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${20 + i * 78}" y="-130" width="62" height="60" rx="6" fill="#BFD9E8"/>`).join('')}<circle cx="80" cy="6" r="22" fill="#333"/><circle cx="340" cy="6" r="22" fill="#333"/><line x1="200" y1="-150" x2="260" y2="-260" stroke="#333" stroke-width="5"/><text x="210" y="-80" font-size="28" font-family="Inter" font-weight="900" fill="#7A2E3A" text-anchor="middle">28</text></g>`;
  const table = (x, y) => `<g transform="translate(${x} ${y}) scale(.55)"><ellipse cx="0" cy="0" rx="150" ry="46" fill="#D9D2C2"/><rect x="-20" y="0" width="40" height="120" fill="#BDB4A0"/><ellipse cx="0" cy="-6" rx="150" ry="46" fill="#ECE6D8"/>${[-60, -10, 40].map((dx, i) => `<rect x="${dx}" y="-20" width="34" height="48" rx="4" fill="#fff" stroke="#999" stroke-width="2" transform="rotate(${-15 + i * 15 + Math.sin(t * 2 + i) * 2} ${dx + 17} 4)"/><text x="${dx + 17}" y="12" font-size="22" text-anchor="middle" fill="${i % 2 ? '#C8202C' : '#222'}">${['♠', '♥', '♣'][i]}</text>`).join('')}<rect x="-170" y="60" width="60" height="16" rx="6" fill="#7A5A3A"/><rect x="110" y="60" width="60" height="16" rx="6" fill="#7A5A3A"/></g>`;
  let leaves = ''; for (let i = 0; i < 10; i++) { const p = ((t * 0.12 + i * 0.1) % 1); leaves += `<ellipse cx="${(i * 113 + Math.sin(t * 1.5 + i) * 60) % 1080}" cy="${380 + p * 1300}" rx="14" ry="8" fill="${i % 2 ? '#D9962E' : '#B8642A'}" transform="rotate(${t * 90 + i * 40} ${(i * 113) % 1080} ${380 + p * 1300})" opacity=".9"/>`; }
  let birds = ''; for (let i = 0; i < 3; i++) { const x = 200 + i * 300 + Math.sin(t * 3 + i) * 14; birds += `<g transform="translate(${x} 1560)"><ellipse rx="26" ry="16" fill="#8A8F99"/><circle cx="22" cy="-12" r="11" fill="#7A7F89"/><path d="M32 -12 l10 3 l-10 3Z" fill="#E8A93A"/></g>`; }
  return W(`<rect width="1080" height="1920" fill="url(#ssk)"/>
   <g fill="#F1D9B8"><rect x="0" y="420" width="260" height="400"/><rect x="250" y="380" width="300" height="440" fill="#E7B9A0"/><rect x="540" y="430" width="280" height="390" fill="#F4E6C8"/><rect x="810" y="400" width="270" height="420" fill="#D9C7E0"/></g>
   ${Array.from({ length: 4 }, (_, c) => Array.from({ length: 3 }, (_, r) => `<rect x="${40 + c * 270}" y="${460 + r * 110}" width="60" height="80" fill="#5A6B80" opacity=".7"/><rect x="${140 + c * 270}" y="${460 + r * 110}" width="60" height="80" fill="#5A6B80" opacity=".7"/>`).join('')).join('')}
   <line x1="0" y1="560" x2="1080" y2="560" stroke="#333" stroke-width="3"/>
   ${tram}
   <rect y="840" width="1080" height="1080" fill="#CDBE9C"/>
   <g stroke="#2E4A3A" stroke-width="8">${Array.from({ length: 28 }, (_, i) => `<line x1="${i * 40}" y1="760" x2="${i * 40}" y2="860"/>`).join('')}<line x1="0" y1="770" x2="1080" y2="770"/><line x1="0" y1="850" x2="1080" y2="850"/></g>
   ${tree(90, 700, 1.1)}${tree(1000, 690, 1.15)}
   ${table(330, 905)}${table(760, 915)}
   ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 149) % 1080}" cy="${1200 + (i * 83) % 700}" r="${3 + (i % 3)}" fill="#B9A984"/>`).join('')}
   ${leaves}${birds}`,
    `<linearGradient id="ssk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CCBEB"/><stop offset="1" stop-color="#E8F2F7"/></linearGradient>`);
}
