// New backgrounds: soutoSVG (Braga-style historic shopping street at night with Christmas light arches), livrariaSVG (Coimbra-style old bookshop with tall wooden shelves and a sliding ladder)
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function soutoSVG(t = 0) {
  const cols = ['#FFD45C', '#E2365B', '#7FD1FF', '#9BE27A'];
  // facades on both sides in perspective
  let fac = '';
  const lf = [['#E9D6B8', 0], ['#C9DCE6', 1], ['#F1C7B5', 2]];
  lf.forEach(([c, i]) => {
    const y0 = 380 + i * 40;
    fac += `<rect x="${-10 + i * 0}" y="${y0}" width="${300 - i * 60}" height="${1200 - i * 80}" fill="${c}" opacity="${1 - i * 0.08}"/>`;
  });
  // left facade with windows and balconies
  let lw = '';
  for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) {
    const on = ((Math.floor(t * 0.7) + r + k) % 5) !== 0;
    lw += `<rect x="${40 + k * 120}" y="${460 + r * 170}" width="80" height="120" rx="6" fill="${on ? '#FFE3A1' : '#5B6E86'}"/><rect x="${30 + k * 120}" y="${580 + r * 170}" width="100" height="10" fill="#2B2B33"/>`;
  }
  let rw = '';
  for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) {
    const on = ((Math.floor(t * 0.6) + r * 2 + k) % 4) !== 0;
    rw += `<rect x="${820 + k * 120}" y="${460 + r * 170}" width="80" height="120" rx="6" fill="${on ? '#FFE3A1' : '#5B6E86'}"/><rect x="${810 + k * 120}" y="${580 + r * 170}" width="100" height="10" fill="#2B2B33"/>`;
  }
  // shop windows at street level
  const shop = (x, w, c, gl) => `<rect x="${x}" y="1180" width="${w}" height="260" fill="${c}"/><rect x="${x + 20}" y="1210" width="${w - 40}" height="200" rx="8" fill="${gl}"/>`;
  // light arches across the street
  let arches = '';
  for (let a = 0; a < 4; a++) {
    const y = 560 + a * 120, sx = 300 + a * 55, ex = 780 - a * 55, sag = 80 - a * 12;
    arches += `<path d="M${sx} ${y} Q 540 ${y + sag} ${ex} ${y}" stroke="#2B2B33" stroke-width="3" fill="none"/>`;
    for (let i = 0; i <= 10; i++) {
      const u = i / 10, x = (1 - u) * (1 - u) * sx + 2 * u * (1 - u) * 540 + u * u * ex, yy = (1 - u) * (1 - u) * y + 2 * u * (1 - u) * (y + sag) + u * u * y;
      const on = ((i + a + Math.floor(t * 3)) % 3) !== 0;
      arches += `<circle cx="${x}" cy="${yy}" r="${9 - a}" fill="${cols[(i + a) % 4]}" opacity="${on ? 1 : 0.3}"/>`;
    }
    arches += `<g transform="translate(540 ${y + sag / 2 + 10}) rotate(${Math.sin(t * 1.5 + a) * 6})"><path d="M0 -26 L7 -8 L26 -8 L11 4 L17 24 L0 12 L-17 24 L-11 4 L-26 -8 L-7 -8 Z" fill="#FFD45C" opacity=".95" transform="scale(${1 - a * 0.15})"/></g>`;
  }
  // walking shoppers with bags
  let ppl = '';
  for (let i = 0; i < 4; i++) {
    const x = ((t * (40 + i * 12) + i * 300) % 1300) - 110, y = 1500 + (i % 2) * 40, c = ['#0B2343', '#7A2E3A', '#2F6B55', '#5A3E8C'][i];
    const bob = Math.abs(Math.sin(t * 5 + i)) * 8;
    ppl += `<g transform="translate(${x} ${y - bob})"><circle cy="-120" r="26" fill="#3A2A20"/><rect x="-26" y="-94" width="52" height="110" rx="20" fill="${c}"/><rect x="22" y="-40" width="34" height="40" rx="4" fill="${cols[i]}"/><path d="M28 -40 q 11 -16 22 0" stroke="#333" stroke-width="3" fill="none"/></g>`;
  }
  return W(`<rect width="1080" height="1920" fill="url(#ssky)"/>
   ${[...Array(30)].map((_, i) => `<circle cx="${(i * 137) % 1080}" cy="${(i * 71) % 360}" r="${i % 3 ? 2 : 3}" fill="#fff" opacity="${0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))}"/>`).join('')}
   <path d="M330 380 L540 300 L750 380 L750 1180 L330 1180 Z" fill="#2E3A55"/>
   <rect x="470" y="200" width="140" height="300" fill="#3B4868"/><path d="M460 200 L540 120 L620 200 Z" fill="#3B4868"/><circle cx="540" cy="300" r="34" fill="#F4E6C0"/><line x1="540" y1="300" x2="540" y2="${300 - 24}" stroke="#333" stroke-width="4"/><line x1="540" y1="300" x2="${540 + 18 * Math.cos(t)}" y2="${300 + 18 * Math.sin(t)}" stroke="#333" stroke-width="4"/>
   <rect x="0" y="380" width="300" height="1060" fill="#E9D6B8"/><rect x="780" y="380" width="300" height="1060" fill="#C9DCE6"/>
   <path d="M0 380 L300 380 L300 360 L0 340 Z" fill="#B65A3A"/><path d="M780 380 L1080 380 L1080 340 L780 360 Z" fill="#B65A3A"/>
   ${lw}${rw}
   ${shop(0, 300, '#7A2E3A', '#FFE9B8')}${shop(780, 300, '#0B2343', '#FFE9B8')}
   <g fill="#E2365B"><circle cx="90" cy="1330" r="26"/><rect x="140" y="1300" width="60" height="60" fill="#2FA36B"/><rect x="900" y="1290" width="70" height="70" fill="#C8202C"/><circle cx="1010" cy="1330" r="24" fill="#FFD45C"/></g>
   <path d="M300 1180 L780 1180 L1080 1920 L0 1920 Z" fill="#8C8F96"/>
   ${[...Array(9)].map((_, i) => `<path d="M${540 - 30 - i * 60} ${1200 + i * 80} L${540 + 30 + i * 60} ${1200 + i * 80}" stroke="#A4A7AE" stroke-width="${3 + i}"/>`).join('')}
   ${arches}${ppl}`,
    `<linearGradient id="ssky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A1530"/><stop offset=".5" stop-color="#1D2C55"/><stop offset="1" stop-color="#2E3A55"/></linearGradient>`);
}
function livrariaSVG(t = 0) {
  const bc = ['#C8202C', '#0B2343', '#2F6B55', '#E8A93A', '#7A2E3A', '#5A3E8C', '#3E7CB1', '#D9C9A3'];
  let shelves = '';
  const shelf = (x0, w) => {
    let s = `<rect x="${x0}" y="380" width="${w}" height="1120" fill="#5A3A22"/>`;
    for (let r = 0; r < 7; r++) {
      const y = 420 + r * 155;
      let x = x0 + 16, k = r * 3 + x0;
      while (x < x0 + w - 40) {
        const bw = 22 + ((k * 7) % 4) * 6, bh = 100 + ((k * 5) % 3) * 14;
        s += `<rect x="${x}" y="${y + 130 - bh}" width="${bw}" height="${bh}" fill="${bc[k % 8]}"/><rect x="${x + 4}" y="${y + 150 - bh}" width="${bw - 8}" height="5" fill="#F4E6C0" opacity=".7"/>`;
        x += bw + 3; k++;
      }
      s += `<rect x="${x0}" y="${y + 130}" width="${w}" height="16" fill="#3E2716"/>`;
    }
    return s;
  };
  shelves = shelf(0, 360) + shelf(720, 360);
  const lx = 160 + Math.sin(t * 0.6) * 90;
  const sw = Math.sin(t * 1.6) * 6;
  let dust = '';
  for (let i = 0; i < 14; i++) { const y = 900 - ((t * 20 + i * 70) % 600), x = 420 + (i * 53) % 260 + Math.sin(t + i) * 10; dust += `<circle cx="${x}" cy="${y}" r="3" fill="#FFE9B8" opacity=".6"/>`; }
  return W(`<rect width="1080" height="1920" fill="#3A2616"/>
   <rect x="360" y="380" width="360" height="1120" fill="#6E4A2C"/>
   <path d="M380 1500 L380 760 Q 540 560 700 760 L700 1500 Z" fill="#C8B89A"/>
   <path d="M400 1500 L400 770 Q 540 590 680 770 L680 1500 Z" fill="#E9DCC0"/>
   <g stroke="#7A2E3A" stroke-width="16" fill="none"><path d="M440 1500 C 440 1300, 640 1300, 640 1120 C 640 980, 470 980, 470 860"/></g>
   ${[...Array(9)].map((_, i) => `<rect x="${430 + (i < 5 ? i * 40 : 590 - (i - 5) * 40)}" y="${1480 - i * 70}" width="60" height="12" fill="#5A1E28"/>`).join('')}
   ${shelves}
   <rect x="${lx}" y="420" width="12" height="1100" fill="#B88A55" transform="rotate(4 ${lx} 420)"/><rect x="${lx + 90}" y="420" width="12" height="1100" fill="#B88A55" transform="rotate(4 ${lx + 90} 420)"/>
   ${[...Array(10)].map((_, i) => `<rect x="${lx + 4 + i * 7.6}" y="${480 + i * 104}" width="96" height="10" fill="#B88A55"/>`).join('')}
   <g transform="translate(540 380) rotate(${sw})"><line x1="0" y1="0" x2="0" y2="200" stroke="#2B2B33" stroke-width="4"/><path d="M-70 260 L-40 200 L40 200 L70 260 Z" fill="#2F6B55"/><ellipse cx="0" cy="262" rx="70" ry="12" fill="#FFE3A1"/><path d="M-70 262 L-260 900 L260 900 L70 262 Z" fill="#FFE3A1" opacity=".12"/></g>
   ${dust}
   <rect x="0" y="1500" width="1080" height="420" fill="#4A2E1A"/>
   ${[...Array(8)].map((_, i) => `<line x1="${i * 160}" y1="1500" x2="${i * 160 - 200}" y2="1920" stroke="#3A2414" stroke-width="5"/>`).join('')}
   <rect x="0" y="1480" width="1080" height="24" fill="#2E1C10"/>`);
}
