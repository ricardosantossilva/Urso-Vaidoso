// Backgrounds: gafanhaSVG (codfish drying racks by the Aveiro lagoon at dawn), cabazesSVG (Christmas hamper packing room), giraldoSVG (Évora main square at night with arcades, fountain, church and Christmas tree)
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function gafanhaSVG(t = 0) {
  // Gafanha-style seca do bacalhau: wooden racks with split codfish swaying, lagoon, moliceiro boat, gulls, dawn sky
  const fish = (x, y, i) => { const r = Math.sin(t * 2.2 + i) * 6; return `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 L-26 16 L-30 110 L0 140 L30 110 L26 16 Z" fill="#EFE3C4" stroke="#C9B48E" stroke-width="4"/><path d="M-14 140 L0 168 L14 140 Z" fill="#D9C9A2"/><line x1="0" y1="-8" x2="0" y2="6" stroke="#6B4A32" stroke-width="4"/></g>`; };
  const rack = (y, s, n, off) => { let f = ''; for (let i = 0; i < n; i++) f += fish(off + i * 92, y + 12, i + y); return `<g transform="scale(${s})">${f}<rect x="${off - 60}" y="${y}" width="${n * 92 + 40}" height="12" fill="#7A5434"/>${[off - 50, off + n * 92 - 30].map(x => `<rect x="${x}" y="${y}" width="12" height="260" fill="#6B4A32"/>`).join('')}</g>`; };
  let gulls = ''; for (let i = 0; i < 4; i++) { const x = (t * 60 + i * 290) % 1200 - 60, y = 140 + i * 50 + Math.sin(t * 3 + i) * 12; gulls += `<path d="M${x - 24} ${y} q 12 -14 24 0 q 12 -14 24 0" stroke="#3A3A3A" stroke-width="5" fill="none"/>`; }
  const boatX = 120 + Math.sin(t * 0.6) * 30;
  return W(`<rect width="1080" height="1920" fill="url(#gsk)"/>
   <circle cx="820" cy="${440 - t * 2}" r="90" fill="#FFD27A" opacity=".95"/>${gulls}
   <rect y="560" width="1080" height="200" fill="#7FB3C8"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${(i * 131 + t * 20) % 1080}" y="${590 + (i % 4) * 40}" width="70" height="5" rx="2" fill="#E9F4F8" opacity=".7"/>`).join('')}
   <g transform="translate(${boatX} 640)"><path d="M0 0 Q 160 60 320 0 L300 40 Q 160 80 20 40 Z" fill="#1F4E8C"/><path d="M0 0 Q -20 -50 10 -70" stroke="#C8202C" stroke-width="12" fill="none"/><path d="M320 0 Q 340 -40 320 -60" stroke="#F3C969" stroke-width="10" fill="none"/><rect x="60" y="8" width="200" height="16" fill="#F3C969"/><rect x="100" y="8" width="40" height="16" fill="#2FA36B"/></g>
   <rect y="760" width="1080" height="1160" fill="#CDBF98"/><rect y="760" width="1080" height="30" fill="#B8A77E"/>
   ${rack(820, 1, 11, 60)}
   <rect y="1300" width="1080" height="620" fill="#BFAF86"/>${Array.from({ length: 26 }, (_, i) => `<ellipse cx="${(i * 149) % 1080}" cy="${1340 + (i * 67) % 560}" rx="${10 + (i % 4) * 4}" ry="5" fill="#A8976E"/>`).join('')}
   <g transform="translate(860 1080)"><rect x="-70" y="0" width="140" height="200" fill="#F2EDE2"/><path d="M-90 0 L0 -70 L90 0 Z" fill="#B65A3A"/><rect x="-20" y="110" width="40" height="90" fill="#6B4A32"/><text x="0" y="60" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#1F4E8C">SECA</text></g>`,
   `<linearGradient id="gsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7B08A"/><stop offset=".55" stop-color="#FBE0B8"/><stop offset="1" stop-color="#EAF3F6"/></linearGradient>`);
}
function cabazesSVG(t = 0) {
  // office packing room: shelves of wicker hampers with red bows, wrapping paper roll, client list board, window with snow
  const hamper = (x, y, s, c, i) => { const b = Math.sin(t * 3 + i) * 3; return `<g transform="translate(${x} ${y + b}) scale(${s})"><path d="M-80 0 L80 0 L64 90 L-64 90 Z" fill="#C89A5A"/>${[0, 1, 2].map(k => `<line x1="-76" y1="${18 + k * 26}" x2="76" y2="${18 + k * 26}" stroke="#A47A42" stroke-width="5"/>`).join('')}<path d="M-70 0 Q 0 -110 70 0" stroke="#A47A42" stroke-width="10" fill="none"/><ellipse cx="-30" cy="-12" rx="22" ry="34" fill="#2FA36B"/><rect x="2" y="-60" width="18" height="60" rx="5" fill="#7A2E3A"/><ellipse cx="44" cy="-10" rx="26" ry="16" fill="#EFE3C4"/><path d="M-12 4 l-26 -18 l0 30 Z M12 4 l26 -18 l0 30 Z" fill="${c}"/><circle cx="0" cy="4" r="10" fill="${c}"/></g>`; };
  let snow = ''; for (let i = 0; i < 18; i++) { const x = 640 + (i * 53) % 340, y = 385 + ((t * 50 + i * 37) % 190); snow += `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`; }
  return W(`<rect width="1080" height="1920" fill="#E8D9C2"/>
   <rect x="620" y="380" width="380" height="200" fill="#3C5E86"/>${snow}<rect x="620" y="380" width="380" height="200" fill="none" stroke="#FBF5EA" stroke-width="18"/><line x1="810" y1="380" x2="810" y2="580" stroke="#FBF5EA" stroke-width="10"/>
   <g transform="translate(90 380) scale(1 0.5)"><rect width="430" height="400" rx="10" fill="#FBF5EA" stroke="#7A5434" stroke-width="12"/><text x="215" y="66" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#7A2E3A">CLIENTES</text>${Array.from({ length: 6 }, (_, i) => `<rect x="40" y="${100 + i * 46}" width="${220 + (i * 37) % 120}" height="14" rx="6" fill="#9FB3C8"/><path d="M${330 + (i % 2) * 20} ${100 + i * 46} l10 12 l20 -24" stroke="#2FA36B" stroke-width="7" fill="none" opacity="${((t * 1.5) % 6) > i ? 1 : 0}"/>`).join('')}</g>
   ${[600, 800].map(y => `<rect x="0" y="${y}" width="1080" height="18" fill="#7A5434"/>`).join('')}
   ${[0, 1, 2, 3, 4].map(i => hamper(120 + i * 210, 690, 0.9, ['#C8202C', '#2E6DB4', '#C8202C', '#2FA36B', '#C8202C'][i], i)).join('')}
   ${[0, 1, 2, 3, 4].map(i => hamper(120 + i * 210, 890, 0.9, ['#2FA36B', '#C8202C', '#2E6DB4', '#C8202C', '#2FA36B'][i], i + 5)).join('')}
   <rect y="1000" width="1080" height="920" fill="#B98E5E"/>${Array.from({ length: 8 }, (_, i) => `<rect x="0" y="${1040 + i * 110}" width="1080" height="4" fill="#A27A4E"/>`).join('')}
   `);
}
function giraldoSVG(t = 0) {
  // Évora-style main square at night: arcaded white houses, marble fountain with spouts, granite church front, lit Christmas tree, stars
  let drops = ''; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, p = (t * 1.6 + i * 0.13) % 1; drops += `<circle cx="${540 + Math.cos(a) * 60 * p}" cy="${1060 - Math.sin(p * Math.PI) * 60 + p * 30}" r="6" fill="#BFE3F5" opacity="${1 - p}"/>`; }
  let bulbs = ''; for (let i = 0; i < 22; i++) { const y = 560 + (i % 11) * 38, x = 880 + ((i % 11) * 8) * (i < 11 ? -1 : 1) * 0.9 + (i < 11 ? -10 : 10); bulbs += `<circle cx="${x}" cy="${y}" r="9" fill="${['#FFD45C', '#E2365B', '#7FD0F5'][i % 3]}" opacity="${0.4 + 0.6 * ((Math.sin(t * 4 + i) + 1) / 2)}"/>`; }
  return W(`<rect width="1080" height="1920" fill="url(#ev)"/>
   ${Array.from({ length: 14 }, (_, i) => `<circle cx="${(i * 181) % 1080}" cy="${40 + (i * 53) % 260}" r="${2 + (i % 2)}" fill="#fff" opacity="${0.5 + 0.5 * Math.sin(t * 2 + i)}"/>`).join('')}
   <g fill="#D8CDB4"><rect x="340" y="330" width="400" height="560"/><rect x="330" y="250" width="90" height="640"/><rect x="660" y="250" width="90" height="640"/><path d="M330 250 l45 -60 l45 60 Z M660 250 l45 -60 l45 60 Z"/><path d="M420 330 Q 540 250 660 330 Z"/></g><circle cx="540" cy="420" r="34" fill="#5A4A3A"/><rect x="500" y="700" width="80" height="190" rx="40" fill="#5A4A3A"/>
   ${[0, 1].map(side => `<g transform="translate(${side ? 760 : 0} 0)"><rect y="420" width="320" height="470" fill="#F4F1EA"/><rect y="400" width="320" height="24" fill="#E8C060"/>${[0, 1, 2].map(k => `<rect x="${30 + k * 100}" y="470" width="50" height="70" fill="#F3C969" opacity=".85"/>`).join('')}${[0, 1, 2, 3].map(k => `<path d="M${k * 80} 890 L${k * 80} 720 Q ${k * 80 + 40} 660 ${k * 80 + 80} 720 L${k * 80 + 80} 890 Z" fill="#3A3550"/>`).join('')}</g>`).join('')}
   <rect y="890" width="1080" height="1030" fill="#6E6A78"/>${Array.from({ length: 10 }, (_, r) => `<path d="M-30 ${940 + r * 90} ${Array.from({ length: 20 }, (_, i) => `l 30 ${i % 2 ? -18 : 18}`).join(' ')}" stroke="#58546A" stroke-width="8" fill="none"/>`).join('')}
   <g transform="translate(540 1000)"><ellipse cx="0" cy="90" rx="170" ry="40" fill="#E7E2D6"/><rect x="-150" y="50" width="300" height="40" fill="#E7E2D6"/><ellipse cx="0" cy="50" rx="150" ry="30" fill="#7FB8D8"/><rect x="-14" y="-40" width="28" height="90" fill="#E7E2D6"/><circle cx="0" cy="-50" r="26" fill="#E7E2D6"/></g>${drops}
   <path d="M880 500 L770 940 L990 940 Z" fill="#1F6B3A"/><path d="M880 500 L800 760 L960 760 Z" fill="#2A8048"/><rect x="866" y="940" width="28" height="40" fill="#6B4A32"/><path d="M880 470 l10 22 l24 2 l-18 15 l6 23 l-22 -13 l-22 13 l6 -23 l-18 -15 l24 -2 Z" fill="#FFD45C" transform="rotate(${Math.sin(t * 2) * 6} 880 495)"/>${bulbs}`,
   `<linearGradient id="ev" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1A3A"/><stop offset="1" stop-color="#3A3F78"/></linearGradient>`);
}
if (typeof module !== 'undefined') module.exports = { gafanhaSVG, cabazesSVG, giraldoSVG };
