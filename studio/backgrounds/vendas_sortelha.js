// New backgrounds: vendasSVG (sales office of a new housing development with a rotating scale model), sortelhaSVG (Sortelha-style granite walled village at sunset with an old granite house)
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function vendasSVG(t = 0) {
  // back wall with a big rendered poster, floor plan, blinking sign; glass case with a turning building model
  const blink = (Math.floor(t * 2) % 2) === 0;
  const ang = Math.sin(t * 0.9) * 0.5;
  const bw = 150 * Math.cos(ang), side = 70 * Math.abs(Math.sin(ang));
  let floors = '';
  for (let f = 0; f < 6; f++) for (let w = 0; w < 4; w++) floors += `<rect x="${-bw / 2 + 10 + w * (bw - 20) / 4}" y="${-f * 38 - 34}" width="${(bw - 20) / 4 - 8}" height="22" fill="${(f + w + Math.floor(t)) % 5 === 0 ? '#FFE9A8' : '#9CC8E8'}"/>`;
  return W(`<rect width="1080" height="1920" fill="#EDE7DD"/>
   <rect x="0" y="0" width="1080" height="160" fill="#0B2343"/>
   <text x="870" y="132" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" letter-spacing="4" fill="${blink ? '#FFD45C' : '#C9A94A'}">VENDE-SE</text>
   <g transform="translate(80 400)"><rect width="560" height="360" rx="10" fill="#fff"/><rect x="16" y="16" width="528" height="270" fill="url(#rsk)"/>
     <rect x="120" y="90" width="300" height="196" fill="#F4F1EA"/>${Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, c) => `<rect x="${136 + c * 56}" y="${104 + r * 46}" width="40" height="30" fill="#7FB2D6"/>`).join('')).join('')}
     <rect x="16" y="260" width="528" height="26" fill="#6BB45E"/>
     <text x="280" y="336" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#0B2343">T2 NOVO · 2027</text></g>
   <g transform="translate(700 400)"><rect width="300" height="360" rx="10" fill="#fff"/><text x="150" y="50" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="#5A6B80">PLANTA</text>
     <rect x="30" y="70" width="240" height="250" fill="none" stroke="#0B2343" stroke-width="8"/><line x1="150" y1="70" x2="150" y2="220" stroke="#0B2343" stroke-width="6"/><line x1="30" y1="220" x2="270" y2="220" stroke="#0B2343" stroke-width="6"/>
     <text x="90" y="150" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="#2E6DB4">QUARTO</text><text x="210" y="150" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="#2E6DB4">QUARTO</text><text x="150" y="280" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="#2E6DB4">SALA · 80 m²</text></g>
   <rect y="820" width="1080" height="1100" fill="#CBB89A"/>
   ${Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${860 + i * 110}" x2="1080" y2="${860 + i * 110}" stroke="#B9A584" stroke-width="4"/>`).join('')}
   <g transform="translate(540 1100)">
     <rect x="-260" y="40" width="520" height="70" fill="#2B2B2B"/><rect x="-240" y="-10" width="480" height="50" fill="#8CC27E"/>
     <g transform="translate(${side / 2} 30)"><rect x="${-bw / 2}" y="-240" width="${bw}" height="240" fill="#F4F1EA"/><rect x="${bw / 2}" y="-240" width="${side}" height="240" fill="#D6D0C4"/>${floors}</g>
     <rect x="-250" y="-300" width="500" height="340" fill="#DDEFF7" opacity=".28" stroke="#fff" stroke-width="4"/>
     <path d="M${-200 + ((t * 120) % 400)} -300 l60 0 l-120 340 l-60 0 Z" fill="#fff" opacity=".25"/></g>
   <g transform="translate(150 1000)"><rect x="-10" y="0" width="20" height="300" fill="#8A7A5E"/><ellipse cx="0" cy="-20" rx="${70 + Math.sin(t * 1.3) * 6}" ry="90" fill="#4E9A4B"/></g>`,
   `<linearGradient id="rsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8EC9EE"/><stop offset="1" stop-color="#E8F5FC"/></linearGradient>`);
}
function sortelhaSVG(t = 0) {
  // granite walled hill village at sunset: castle walls, old granite house with a wooden door, drifting clouds, swaying tree
  const clouds = [0, 1, 2].map(i => { const x = ((t * 18 + i * 420) % 1400) - 200; return `<g transform="translate(${x} ${180 + i * 90})" fill="#FFD9C2" opacity=".85"><ellipse rx="110" ry="34"/><ellipse cx="60" cy="-18" rx="70" ry="30"/></g>`; }).join('');
  const sway = Math.sin(t * 1.4) * 4;
  let stones = ''; for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) stones += `<rect x="${210 + c * 110 + (r % 2) * 50}" y="${960 + r * 52}" width="104" height="46" rx="8" fill="${['#A9A297', '#B8B1A5', '#9C958A'][(r + c) % 3]}"/>`;
  return W(`<rect width="1080" height="1920" fill="url(#ssk)"/>
   <circle cx="820" cy="620" r="90" fill="#FFB65C"/><circle cx="820" cy="620" r="${150 + Math.sin(t * 2) * 8}" fill="#FFB65C" opacity=".25"/>${clouds}
   <path d="M0 760 Q 300 640 600 720 T 1080 680 L1080 900 L0 900 Z" fill="#7C8A62"/>
   <g fill="#8C8578"><rect x="60" y="600" width="380" height="180"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${60 + i * 50}" y="575" width="30" height="30"/>`).join('')}<rect x="300" y="500" width="110" height="280"/>${[0, 1, 2].map(i => `<rect x="${300 + i * 42}" y="475" width="26" height="30"/>`).join('')}</g>
   <line x1="355" y1="500" x2="355" y2="420" stroke="#333" stroke-width="5"/><path d="M355 420 q 30 ${8 + Math.sin(t * 4) * 6} 60 0 l0 34 q -30 ${-8 - Math.sin(t * 4) * 6} -60 0 Z" fill="#C8202C"/>
   <rect y="880" width="1080" height="1040" fill="#6E7556"/>
   <path d="M170 940 L540 760 L910 940 Z" fill="#9A5A3E"/>${Array.from({ length: 8 }, (_, i) => `<line x1="${240 + i * 85}" y1="${905 - Math.abs(i - 3.5) * 0}" x2="540" y2="770" stroke="#7E4630" stroke-width="3" opacity=".5"/>`).join('')}
   <rect x="200" y="940" width="680" height="380" fill="#B2AB9F"/>${stones}
   <rect x="470" y="1110" width="140" height="210" rx="6" fill="#6B4A32"/><circle cx="590" cy="1220" r="8" fill="#E7C985"/>
   <rect x="270" y="1020" width="120" height="110" fill="#3E5A74"/><rect x="690" y="1020" width="120" height="110" fill="${(Math.floor(t * 0.7) % 2) ? '#FFE9A8' : '#3E5A74'}"/>
   <rect x="262" y="1012" width="136" height="12" fill="#7A6E5C"/><rect x="682" y="1012" width="136" height="12" fill="#7A6E5C"/>
   <text x="540" y="1000" text-anchor="middle" font-family="Lora" font-weight="700" font-size="40" fill="#5A4A3A">1958</text>
   <rect x="700" y="760" width="60" height="120" fill="#8C8578"/><g transform="translate(730 760)">${[0, 1, 2].map(i => { const p = ((t * 0.5 + i / 3) % 1); return `<circle cx="${p * 30}" cy="${-p * 140}" r="${16 + p * 22}" fill="#EEE" opacity="${0.7 - p * 0.7}"/>`; }).join('')}</g>
   <g transform="translate(970 1330) rotate(${sway})"><rect x="-12" y="-300" width="24" height="300" fill="#5B4632"/><circle cx="0" cy="-330" r="100" fill="#4F7A3A"/><circle cx="-60" cy="-280" r="70" fill="#5E8A45"/></g>
   <rect y="1320" width="1080" height="600" fill="#9E978B"/>${Array.from({ length: 40 }, (_, i) => `<rect x="${(i * 131) % 1080}" y="${1340 + Math.floor(i / 8) * 115}" width="120" height="100" rx="18" fill="${i % 2 ? '#8F887C' : '#A8A195'}"/>`).join('')}`,
   `<linearGradient id="ssk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A3F7A"/><stop offset=".55" stop-color="#E88A6A"/><stop offset="1" stop-color="#FFD39A"/></linearGradient>`);
}
if (typeof module !== 'undefined') module.exports = { vendasSVG, sortelhaSVG };
