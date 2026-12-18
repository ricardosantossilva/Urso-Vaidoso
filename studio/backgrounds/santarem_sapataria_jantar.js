// New backgrounds: santaremSVG (Santarém-style Portas do Sol walled garden over the Tagus plain at dusk with Christmas lights),
// sapatariaSVG (small neighbourhood shoe shop at Christmas with a DEZEMBRO wall calendar, 24 and 31 circled),
// jantarSVG (restaurant back room set for a company Christmas dinner with a long table, crackers, disco ball and garland)
const W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function bulbs(x0, y0, x1, sag, n, t, ph = 0) {
  let s = `<path d="M${x0} ${y0} Q ${(x0 + x1) / 2} ${y0 + sag} ${x1} ${y0}" stroke="#2A2A2A" stroke-width="3" fill="none"/>`;
  const cols = ['#FFD45C', '#E2365B', '#3FC18B', '#5AB0FF'];
  for (let i = 1; i < n; i++) { const u = i / n, x = x0 + (x1 - x0) * u, y = y0 + 2 * sag * u * (1 - u) * 1.0;
    const on = (Math.floor(t * 3 + i + ph) % 3) !== 0; s += `<circle cx="${x}" cy="${y + 10}" r="9" fill="${cols[i % 4]}" opacity="${on ? 1 : 0.35}"/>`; }
  return s;
}
function santaremSVG(t = 0) {
  let birds = ''; for (let i = 0; i < 4; i++) { const x = (t * 40 + i * 260) % 1200 - 60, y = 520 + i * 30 + Math.sin(t * 2 + i) * 10;
    birds += `<path d="M${x} ${y} q 14 -12 28 0 q 14 -12 28 0" stroke="#3A2A3A" stroke-width="4" fill="none"/>`; }
  let rip = ''; for (let i = 0; i < 6; i++) { const x = ((t * 30 + i * 200) % 1200) - 100; rip += `<rect x="${x}" y="${900 + i * 14}" width="120" height="4" rx="2" fill="#FFE2B8" opacity=".5"/>`; }
  const tree = (x, y, s, ph) => `<g transform="translate(${x} ${y}) rotate(${Math.sin(t * 1.3 + ph) * 2})"><rect x="-12" y="0" width="24" height="230" fill="#5A3E2B"/><circle cx="0" cy="-30" r="${100 * s}" fill="#2F5B3A"/><circle cx="-60" cy="20" r="${70 * s}" fill="#36683F"/><circle cx="60" cy="20" r="${70 * s}" fill="#36683F"/>${[0,1,2,3,4,5].map(k => `<circle cx="${Math.cos(k*1.1+ph)*70*s}" cy="${-20+Math.sin(k*1.7)*60*s}" r="8" fill="#FFD45C" opacity="${(Math.floor(t*4+k)%2)?1:.4}"/>`).join('')}</g>`;
  return W2(`<rect width="1080" height="1920" fill="url(#ssk)"/>
   <circle cx="760" cy="760" r="90" fill="#FFB86B" opacity=".9"/>
   ${birds}
   <rect x="0" y="820" width="1080" height="200" fill="#7FA36A"/>
   <path d="M0 880 Q 300 860 540 900 T 1080 880 L1080 960 Q 700 940 500 960 T 0 950 Z" fill="#E7A86A" opacity=".9"/>${rip}
   <rect x="0" y="1000" width="1080" height="40" fill="#5E8A55"/>
   <g fill="#C9A77C"><rect x="0" y="1040" width="1080" height="880"/></g>
   <g fill="#B38E63">${[0,1,2,3,4,5,6,7,8].map(i => `<rect x="${i * 130}" y="1000" width="80" height="60"/>`).join('')}</g>
   <rect x="0" y="1040" width="1080" height="16" fill="#9C7A52"/>
   ${tree(120, 860, 1, 0)}${tree(960, 880, 0.9, 2)}
   <g transform="translate(540 1500)"><rect x="-500" y="0" width="1000" height="430" fill="#D8C3A0"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${-500+i*160} 0 q 80 60 160 0" stroke="#B9A07A" stroke-width="6" fill="none"/>`).join('')}</g>
   ${bulbs(-20, 700, 1100, 120, 18, t)}`,
   `<linearGradient id="ssk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B3D78"/><stop offset=".5" stop-color="#C9708A"/><stop offset=".8" stop-color="#FFB27A"/></linearGradient>`);
}
function sapatariaSVG(t = 0) {
  const shoe = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M0 0 h50 q30 0 40 24 h-90 Z" fill="${c}"/><rect x="0" y="20" width="92" height="6" fill="#2A1C14"/></g>`;
  const cols = ['#7A2E3A', '#0B2343', '#C8202C', '#2FA36B', '#5A3E2B', '#E8A93A'];
  let shelves = '';
  for (let r = 0; r < 4; r++) { const y = 600 + r * 140; shelves += `<rect x="40" y="${y + 30}" width="360" height="14" fill="#8A6440"/>`;
    for (let k = 0; k < 3; k++) shelves += shoe(60 + k * 115, y, cols[(r * 3 + k) % 6]); }
  let cal = `<g transform="translate(560 560)"><rect x="0" y="0" width="420" height="440" rx="16" fill="#FFFFFF" stroke="#0B2343" stroke-width="6"/><rect x="0" y="0" width="420" height="80" rx="16" fill="#C8202C"/><text x="210" y="56" font-family="Inter" font-weight="900" font-size="44" fill="#fff" text-anchor="middle">DEZEMBRO</text>`;
  for (let d = 1; d <= 31; d++) { const i = d + 1, cx = 40 + (i % 7) * 57, cy = 130 + Math.floor(i / 7) * 60;
    const red = [1, 8, 25].includes(d); cal += `<text x="${cx}" y="${cy}" font-family="Inter" font-weight="800" font-size="30" fill="${red ? '#C8202C' : '#0B2343'}" text-anchor="middle">${d}</text>`;
    if (d === 24 || d === 31) cal += `<circle cx="${cx}" cy="${cy - 10}" r="${26 + Math.sin(t * 5) * 2}" fill="none" stroke="#2FA36B" stroke-width="5"/>`; }
  cal += `</g>`;
  const sw = Math.sin(t * 1.6) * 6;
  return W2(`<rect width="1080" height="1920" fill="#F3E3C8"/>
   <rect x="0" y="0" width="1080" height="120" fill="#E9D3AE"/>
   ${shelves}${cal}
   <g transform="translate(540 380) rotate(${sw})"><line x1="0" y1="-380" x2="0" y2="0" stroke="#2A2A2A" stroke-width="4"/><path d="M-60 0 h120 l-20 50 h-80 Z" fill="#2FA36B"/><circle cx="0" cy="60" r="16" fill="#FFE9A8"/></g>
   ${bulbs(-20, 420, 1100, 60, 16, t, 1)}
   <rect x="0" y="1060" width="1080" height="860" fill="#B98A5A"/>${[0,1,2,3,4,5,6,7].map(i => `<rect x="${i * 140}" y="1060" width="4" height="860" fill="#9C7046"/>`).join('')}
`);
}
function jantarSVG(t = 0) {
  let spots = ''; for (let i = 0; i < 14; i++) { const a = t * 1.5 + i * 0.45; spots += `<circle cx="${540 + Math.cos(a) * (200 + i * 25)}" cy="${700 + Math.sin(a * 1.3) * (120 + i * 12)}" r="10" fill="#FFFFFF" opacity=".55"/>`; }
  let ball = `<g transform="translate(540 470) rotate(${t * 40})"><circle r="70" fill="#BFC7D2"/>${[0,1,2,3,4,5].map(k => `<rect x="${-70 + k * 23}" y="-70" width="4" height="140" fill="#8E98A6"/>`).join('')}${[0,1,2,3,4,5].map(k => `<rect x="-70" y="${-70 + k * 23}" width="140" height="4" fill="#8E98A6"/>`).join('')}</g>`;
  let table = `<rect x="60" y="1020" width="960" height="40" rx="8" fill="#FFFFFF"/><rect x="60" y="1056" width="960" height="30" fill="#C8202C"/>`;
  for (let i = 0; i < 6; i++) { const x = 130 + i * 160; table += `<ellipse cx="${x}" cy="1030" rx="50" ry="12" fill="#EDEDED" stroke="#BBB"/><rect x="${x + 40}" y="${950 + Math.sin(t * 3 + i) * 3}" width="12" height="70" fill="#E8F0F7" opacity=".9"/><g transform="translate(${x - 30} 1000) rotate(${Math.sin(t * 2 + i) * 8})"><rect x="0" y="0" width="60" height="18" rx="9" fill="${['#FFD45C','#3FC18B','#5AB0FF'][i % 3]}"/></g>`; }
  return W2(`<rect width="1080" height="1920" fill="#4A1F2E"/>
   <rect x="0" y="0" width="1080" height="1060" fill="url(#jw)"/>
   ${[0,1,2,3].map(i => `<rect x="${80 + i * 250}" y="600" width="170" height="260" rx="10" fill="#2B1020" stroke="#C9A24A" stroke-width="6"/><circle cx="${165 + i * 250}" cy="700" r="${4 + (Math.floor(t * 3 + i) % 3)}" fill="#FFE9A8"/>`).join('')}
   ${spots}<line x1="540" y1="0" x2="540" y2="400" stroke="#888" stroke-width="4"/>${ball}
   ${bulbs(-20, 120, 1100, 90, 20, t, 2)}
   <path d="M0 560 Q 270 620 540 560 T 1080 560" stroke="#2F7A4A" stroke-width="22" fill="none"/>${[0,1,2,3,4,5,6,7].map(i => `<circle cx="${70 + i * 135}" cy="${575 + Math.sin(i) * 12}" r="12" fill="#C8202C"/>`).join('')}
   ${table}
   <rect x="0" y="1086" width="1080" height="834" fill="#6E3A2A"/>${[0,1,2,3,4,5,6].map(i => `<rect x="0" y="${1150 + i * 110}" width="1080" height="4" fill="#5A2E20"/>`).join('')}`,
   `<linearGradient id="jw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A2236"/><stop offset="1" stop-color="#7A3346"/></linearGradient>`);
}
