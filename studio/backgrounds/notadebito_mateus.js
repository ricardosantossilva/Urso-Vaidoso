// Backgrounds for 2026-12-08 19:00 (O Urso responde #19 Parte 2):
// escritorioSVG: small transport company back office at dusk, window with a white delivery van and passing lights,
//   printer pushing out a 'NOTA DE DÉBITO' sheet, wall clock, filing shelf with binders, swinging desk lamp
// mateusSVG: Vila Real-style baroque manor (Casa de Mateus style) at sunset, twin pinnacled wings, reflecting pond with ripples,
//   swaying cypresses, drifting clouds, birds
var W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function escritorioSVG(t = 0) {
  const vanX = 520 + Math.sin(t * 0.6) * 6;
  const carX = ((t * 260) % 1400) - 200;
  const paper = Math.min(1, (t % 4) / 2.5);
  const lampA = Math.sin(t * 1.4) * 6;
  const ang = t * 30;
  const binders = ['#C8202C', '#2F6FB2', '#F3C969', '#2FA36B', '#7A2E3A', '#5A6B80', '#E07A2F'];
  return W2(`
   <rect width="1080" height="1920" fill="#E8DCC6"/>
   <rect y="0" width="1080" height="160" fill="#D9CBB2"/>
   <g transform="translate(80 400)">
     <rect width="560" height="520" rx="10" fill="#5B3F2A"/>
     <rect x="20" y="20" width="520" height="480" fill="url(#esky)"/>
     <rect x="20" y="330" width="520" height="170" fill="#4A4F58"/>
     <rect x="20" y="410" width="520" height="8" fill="#E9E2C9" opacity=".6"/>
     <g transform="translate(${carX - 80} 380)"><rect width="110" height="40" rx="12" fill="#2F6FB2"/><circle cx="104" cy="20" r="6" fill="#FFE9A0"/></g>
     <g transform="translate(${vanX - 80} 250)">
       <rect width="240" height="120" rx="14" fill="#F4F6F8"/><rect x="170" y="14" width="60" height="44" rx="8" fill="#9CC6E6"/>
       <rect x="14" y="60" width="140" height="8" fill="#C8202C"/>
       <circle cx="50" cy="122" r="20" fill="#1B2430"/><circle cx="190" cy="122" r="20" fill="#1B2430"/>
     </g>
     <rect x="278" y="20" width="10" height="480" fill="#5B3F2A"/><rect x="20" y="255" width="520" height="10" fill="#5B3F2A"/>
   </g>
   <g transform="translate(860 520)">
     <circle r="80" fill="#fff" stroke="#0B2343" stroke-width="10"/>
     <line x1="0" y1="0" x2="${Math.sin(ang * Math.PI / 180) * 55}" y2="${-Math.cos(ang * Math.PI / 180) * 55}" stroke="#0B2343" stroke-width="8" stroke-linecap="round"/>
     <line x1="0" y1="0" x2="0" y2="-38" stroke="#C8202C" stroke-width="10" stroke-linecap="round" transform="rotate(${ang / 12})"/>
   </g>
   <g transform="translate(700 700)">
     <rect width="320" height="300" fill="#8A6244"/>
     ${binders.map((c, i) => `<rect x="${16 + i * 42}" y="20" width="34" height="120" rx="4" fill="${c}"/><rect x="${16 + i * 42}" y="160" width="34" height="120" rx="4" fill="${binders[(i + 3) % 7]}"/>`).join('')}
   </g>
   <rect y="1000" width="1080" height="920" fill="#B89A7A"/>
   ${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 130}" y="1000" width="4" height="920" fill="#A58866"/>`).join('')}
   <rect x="0" y="960" width="1080" height="50" fill="#6B4A32"/>
   <g transform="translate(120 860)">
     <rect width="200" height="100" rx="12" fill="#3A4250"/><rect x="30" y="-10" width="140" height="20" fill="#2A303A"/>
     <g transform="translate(40 ${-10 - paper * 140})"><rect width="120" height="150" fill="#fff" stroke="#C9D1DC" stroke-width="2"/>
       <text x="60" y="30" font-family="Inter,sans-serif" font-weight="900" font-size="15" fill="#0B2343" text-anchor="middle">NOTA DE DÉBITO</text>
       <rect x="14" y="50" width="90" height="6" fill="#9FB3C8"/><rect x="14" y="66" width="70" height="6" fill="#9FB3C8"/><rect x="14" y="82" width="80" height="6" fill="#9FB3C8"/></g>
     <circle cx="176" cy="74" r="7" fill="${Math.sin(t * 6) > 0 ? '#7CFFB0' : '#2FA36B'}"/>
   </g>
   <g transform="translate(940 160) rotate(${lampA})">
     <line x1="0" y1="0" x2="0" y2="140" stroke="#333" stroke-width="5"/>
     <path d="M-60 200 L60 200 L32 140 L-32 140 Z" fill="#0B6E4F"/>
     <ellipse cx="0" cy="202" rx="60" ry="10" fill="#FFE9A0" opacity=".8"/>
   </g>`,
   `<linearGradient id="esky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B4C70"/><stop offset=".6" stop-color="#E9926A"/><stop offset="1" stop-color="#F6C98A"/></linearGradient>`);
}

function mateusSVG(t = 0) {
  const clouds = [0, 1, 2].map(i => { const x = ((t * 18 + i * 430) % 1500) - 250; return `<ellipse cx="${x}" cy="${180 + i * 90}" rx="160" ry="30" fill="#FBD7B8" opacity=".85"/><ellipse cx="${x + 80}" cy="${166 + i * 90}" rx="90" ry="24" fill="#FDE4CC" opacity=".85"/>`; }).join('');
  const birds = [0, 1, 2, 3].map(i => { const x = ((t * 70 + i * 260) % 1300) - 100, y = 300 + i * 40 + Math.sin(t * 3 + i) * 10; return `<path d="M${x - 14} ${y} Q${x - 7} ${y - 8} ${x} ${y} Q${x + 7} ${y - 8} ${x + 14} ${y}" stroke="#4A2E3A" stroke-width="3" fill="none"/>`; }).join('');
  const manor = (mir) => `
     <rect x="160" y="560" width="760" height="300" fill="#F4EDE0"/>
     <rect x="160" y="540" width="760" height="24" fill="#5A4A3E"/>
     <path d="M440 540 L540 420 L640 540 Z" fill="#F4EDE0" stroke="#5A4A3E" stroke-width="10"/>
     <rect x="520" y="380" width="40" height="60" fill="#5A4A3E"/>
     ${[160, 300, 780, 920].map(x => `<path d="M${x - 10} 540 L${x} 470 L${x + 10} 540 Z" fill="#5A4A3E"/>`).join('')}
     ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${200 + i * 90}" y="600" width="44" height="70" rx="20" fill="${(Math.sin(t * 0.8 + i) > 0.2) ? '#FFD98A' : '#3A3F4A'}"/><rect x="${200 + i * 90}" y="740" width="44" height="80" rx="20" fill="#3A3F4A"/>`).join('')}
     <rect x="500" y="720" width="80" height="140" rx="40" fill="#6B4A32"/>
     ${[100, 980].map(x => `<rect x="${x - 50}" y="600" width="100" height="260" fill="#E6DCC8"/>`).join('')}`;
  const cyp = [60, 1020].map((x, i) => `<g transform="translate(${x} 880) rotate(${Math.sin(t * 1.2 + i) * 2.5})"><path d="M0 0 C -40 -120, -30 -300, 0 -380 C 30 -300, 40 -120, 0 0 Z" fill="#1E4A2E"/></g>`).join('');
  const ripples = Array.from({ length: 10 }, (_, i) => `<rect x="${((i * 170 + t * 40) % 1200) - 100}" y="${920 + (i % 5) * 70}" width="${120 + (i % 3) * 40}" height="4" fill="#fff" opacity=".35"/>`).join('');
  return W2(`
   <rect width="1080" height="1920" fill="url(#msky)"/>
   <circle cx="820" cy="300" r="90" fill="#FFE3A0" opacity=".9"/>
   ${clouds}${birds}
   ${manor()}
   ${cyp}
   <rect y="860" width="1080" height="40" fill="#C9B79A"/>
   <rect y="900" width="1080" height="420" fill="#5C7FA6"/>
   <g transform="translate(0 1760) scale(1 -1)" opacity=".35">${manor()}</g>
   ${ripples}
   <rect y="1320" width="1080" height="600" fill="#7C9A5A"/>
   ${Array.from({ length: 12 }, (_, i) => `<circle cx="${i * 100 + 40}" cy="${1340 + (i % 2) * 20}" r="40" fill="#5E7E3E"/>`).join('')}
   <rect y="1700" width="1080" height="220" fill="#C9B79A"/>`,
   `<linearGradient id="msky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A5A8A"/><stop offset=".5" stop-color="#E9926A"/><stop offset="1" stop-color="#F6C98A"/></linearGradient>`);
}
