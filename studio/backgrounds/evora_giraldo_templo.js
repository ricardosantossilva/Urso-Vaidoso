// New backgrounds: giraldoSVG (Évora-style arcaded main square at night with a marble fountain and a church front), temploSVG (Évora-style Roman temple columns on a hilltop at dusk with a garden and a lamp-lit wall)
const WE = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function giraldoSVG(t = 0) {
  let stars = '';
  for (let i = 0; i < 26; i++) { const x = (i * 137) % 1080, y = 40 + (i * 71) % 330; stars += `<circle cx="${x}" cy="${y}" r="${2 + (i % 3)}" fill="#fff" opacity="${0.35 + 0.4 * Math.abs(Math.sin(t * 1.5 + i))}"/>`; }
  // church facade at the back
  const church = `<rect x="360" y="420" width="360" height="560" fill="#F3EBDD"/><path d="M360 420 L540 330 L720 420 Z" fill="#E7DCC8"/>
    <rect x="320" y="380" width="70" height="600" fill="#EDE3D2"/><rect x="690" y="380" width="70" height="600" fill="#EDE3D2"/>
    <path d="M320 380 Q355 330 390 380 Z" fill="#D9CBB2"/><path d="M690 380 Q725 330 760 380 Z" fill="#D9CBB2"/>
    <rect x="490" y="760" width="100" height="220" rx="50" fill="#5A3B2A"/><circle cx="540" cy="560" r="44" fill="#FFE3A1" opacity="${0.7 + 0.3 * Math.sin(t * 2)}"/>`;
  // arcaded buildings both sides
  let arc = '';
  [[0, 330], [750, 330]].forEach(([x0, w]) => {
    arc += `<rect x="${x0}" y="560" width="${w}" height="560" fill="#F7F1E6"/><rect x="${x0}" y="540" width="${w}" height="24" fill="#C79A3B"/>`;
    for (let k = 0; k < 3; k++) {
      const ax = x0 + 15 + k * 105;
      arc += `<path d="M${ax} 1120 L${ax} 960 Q${ax + 45} 900 ${ax + 90} 960 L${ax + 90} 1120 Z" fill="#3B2F2A"/>`;
      const on = ((Math.floor(t * 0.8) + k + x0) % 4) !== 0;
      arc += `<rect x="${ax + 20}" y="640" width="50" height="80" fill="${on ? '#FFE3A1' : '#7C8BA0'}"/><rect x="${ax + 14}" y="720" width="62" height="8" fill="#2B2B33"/>`;
    }
  });
  // fountain
  let drops = '';
  for (let i = 0; i < 8; i++) { const p = (t * 0.9 + i / 8) % 1, a = (i / 8) * Math.PI * 2; drops += `<circle cx="${540 + Math.cos(a) * 110 * p}" cy="${1050 - 120 * Math.sin(Math.PI * p)}" r="7" fill="#BFE6FF" opacity="${1 - p * 0.6}"/>`; }
  const fountain = `<ellipse cx="540" cy="1170" rx="230" ry="46" fill="#E6E1D8"/><rect x="310" y="1110" width="460" height="60" fill="#F1ECE3"/><ellipse cx="540" cy="1110" rx="230" ry="40" fill="#8FC9E8"/>
    <rect x="515" y="960" width="50" height="150" fill="#EDE8DF"/><ellipse cx="540" cy="965" rx="90" ry="20" fill="#E6E1D8"/><rect x="530" y="900" width="20" height="65" fill="#EDE8DF"/><circle cx="540" cy="895" r="18" fill="#E6E1D8"/>${drops}`;
  // lamp posts
  let lamps = '';
  [130, 950].forEach((x, i) => { lamps += `<rect x="${x - 6}" y="980" width="12" height="320" fill="#2B2B33"/><circle cx="${x}" cy="970" r="26" fill="#FFE3A1" opacity="${0.8 + 0.2 * Math.sin(t * 3 + i)}"/><circle cx="${x}" cy="970" r="60" fill="#FFE3A1" opacity="0.18"/>`; });
  // cobblestone floor
  let cob = '';
  for (let r = 0; r < 10; r++) for (let k = 0; k < 14; k++) cob += `<rect x="${k * 80 + (r % 2) * 40 - 20}" y="${1260 + r * 66}" width="70" height="56" rx="14" fill="${(r + k) % 3 ? '#D8D2C6' : '#C9C2B4'}"/>`;
  return WE(`<rect width="1080" height="1920" fill="url(#gsky)"/>${stars}<circle cx="880" cy="160" r="46" fill="#FFF4D6"/>${church}${arc}<rect x="0" y="1120" width="1080" height="140" fill="#BDB6A8"/>${fountain}${lamps}<rect x="0" y="1250" width="1080" height="670" fill="#B5AE9F"/>${cob}`,
    `<linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1A3A"/><stop offset="0.5" stop-color="#2C3E72"/><stop offset="1" stop-color="#5B5E8E"/></linearGradient>`);
}
function temploSVG(t = 0) {
  const sunY = 760 + Math.sin(t * 0.3) * 10;
  let birds = '';
  for (let i = 0; i < 4; i++) { const x = ((t * 60 + i * 260) % 1300) - 100, y = 520 + i * 40 + Math.sin(t * 2 + i) * 12; birds += `<path d="M${x} ${y} q14 -12 28 0 q14 -12 28 0" stroke="#3B2440" stroke-width="5" fill="none"/>`; }
  // podium and columns
  let cols = '';
  for (let k = 0; k < 6; k++) {
    const x = 250 + k * 110;
    cols += `<rect x="${x}" y="620" width="56" height="430" fill="#E8DCC4"/><rect x="${x - 10}" y="600" width="76" height="26" fill="#D9C9A8"/><rect x="${x - 6}" y="1040" width="68" height="16" fill="#D9C9A8"/>`;
    for (let f = 1; f < 4; f++) cols += `<line x1="${x + f * 14}" y1="630" x2="${x + f * 14}" y2="1040" stroke="#CDBE9F" stroke-width="3"/>`;
  }
  const temple = `<rect x="220" y="560" width="640" height="44" fill="#D9C9A8"/><rect x="236" y="530" width="300" height="30" fill="#CDBE9F"/>${cols}<rect x="180" y="1056" width="720" height="200" fill="#B9A88A"/>
    <g fill="#A8987A">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${190 + i * 90}" y="${1070 + (i % 2) * 60}" width="80" height="50"/>`).join('')}</g>`;
  let trees = '';
  [[90, 1120], [990, 1100]].forEach(([x, y], i) => { const sw = Math.sin(t * 1.2 + i) * 6; trees += `<rect x="${x - 10}" y="${y}" width="20" height="200" fill="#5A3B2A"/><ellipse cx="${x + sw}" cy="${y - 40}" rx="90" ry="110" fill="#3F7A3A"/><ellipse cx="${x + sw * 1.4 - 20}" cy="${y - 80}" rx="60" ry="70" fill="#4E9146"/>`; });
  let lamps = '';
  for (let i = 0; i < 5; i++) lamps += `<circle cx="${120 + i * 210}" cy="1300" r="14" fill="#FFE3A1" opacity="${0.6 + 0.4 * Math.abs(Math.sin(t * 2 + i))}"/>`;
  return WE(`<rect width="1080" height="1920" fill="url(#tsky)"/><circle cx="540" cy="${sunY}" r="120" fill="#FFB65C" opacity="0.9"/>${birds}<path d="M0 1050 Q300 980 540 1010 T1080 1000 L1080 1920 L0 1920 Z" fill="#7E8B4A"/>${temple}${trees}<rect x="0" y="1290" width="1080" height="30" fill="#E9DFC9"/>${lamps}<rect x="0" y="1320" width="1080" height="600" fill="#C7B48C"/>`,
    `<linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2D2A5A"/><stop offset="0.45" stop-color="#B75A6A"/><stop offset="0.8" stop-color="#F2A25C"/><stop offset="1" stop-color="#F7C98A"/></linearGradient>`);
}
