// New backgrounds (2026-12-02 19:00, O Urso responde #13 Parte 2):
// faroSVG: Faro-style old town gate (Arco da Vila) at golden hour, white neoclassical arch with a bell niche, storks nesting on top flapping, swaying palm trees, orange-tiled roofs and wavy calçada
// silvesSVG: Silves-style red sandstone castle on a hill at dusk above the Arade river, crenellated walls, waving flag, rows of orange trees with bobbing oranges, river ripples and a rising moon
const W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function faroSVG(t = 0) {
  const palm = (x, y, s, ph) => {
    const sw = Math.sin(t * 1.3 + ph) * 6;
    let fr = '';
    for (let i = 0; i < 7; i++) { const a = -160 + i * 25 + sw; fr += `<path d="M0 0 Q ${Math.cos(a * Math.PI / 180) * 90} ${Math.sin(a * Math.PI / 180) * 90 - 30} ${Math.cos(a * Math.PI / 180) * 170} ${Math.sin(a * Math.PI / 180) * 170 + 30}" stroke="#2F7A3E" stroke-width="22" fill="none" stroke-linecap="round"/>`; }
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q ${-10 + sw} 260 ${10} 560" stroke="#8A6A45" stroke-width="30" fill="none"/>${fr}</g>`;
  };
  const stork = (x, y, ph) => {
    const f = Math.sin(t * 6 + ph) * 18;
    return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="34" ry="18" fill="#fff"/><path d="M-10 -4 L-50 ${-20 - f} L-20 6 Z M10 -4 L50 ${-20 - f} L20 6 Z" fill="#222"/><circle cx="30" cy="-24" r="10" fill="#fff"/><path d="M38 -26 L62 -20 L38 -20 Z" fill="#E2552B"/><path d="M20 -16 L28 -24" stroke="#fff" stroke-width="8"/></g>`;
  };
  const roofs = Array.from({ length: 6 }, (_, i) => `<rect x="${i * 190 - 20}" y="${930 + (i % 2) * 30}" width="170" height="260" fill="${['#F4EEE2', '#F6E3B8', '#EADFD0'][i % 3]}"/><path d="M${i * 190 - 30} ${930 + (i % 2) * 30} L${i * 190 + 65} ${880 + (i % 2) * 30} L${i * 190 + 160} ${930 + (i % 2) * 30} Z" fill="#C8643A"/>`).join('');
  let calc = '';
  for (let r = 0; r < 10; r++) calc += `<path d="M0 ${1400 + r * 55} Q 270 ${1385 + r * 55} 540 ${1400 + r * 55} T 1080 ${1400 + r * 55}" stroke="#2B2B2B" stroke-width="8" fill="none" opacity=".35"/>`;
  return W2(`<rect width="1080" height="1920" fill="url(#fsk)"/>
   <circle cx="200" cy="520" r="${80 + Math.sin(t) * 3}" fill="#FFD27A" opacity=".9"/>
   ${roofs}
   <g transform="translate(540 0)">
     <rect x="-260" y="620" width="520" height="780" fill="#FAF6EC"/>
     <path d="M-130 1400 L-130 1060 A130 130 0 0 1 130 1060 L130 1400 Z" fill="#5B4636"/>
     <rect x="-280" y="600" width="560" height="40" fill="#EDE5D3"/>
     <rect x="-60" y="660" width="120" height="170" rx="60" fill="#E9DFC9"/>
     <g transform="rotate(${Math.sin(t * 2) * 8} 0 690)"><path d="M-26 690 L26 690 L34 760 L-34 760 Z" fill="#B8862E"/></g>
     <path d="M-300 600 L0 470 L300 600 Z" fill="#FAF6EC" stroke="#EDE5D3" stroke-width="10"/>
     <ellipse cx="0" cy="455" rx="90" ry="28" fill="#7A5A3A"/>
     ${stork(-20, 418, 0)}${stork(80, 430, 1.7)}
   </g>
   ${palm(110, 840, 1.1, 0)}${palm(980, 820, 1.15, 2)}
   <rect y="1390" width="1080" height="530" fill="#E8E1D3"/>${calc}
   ${[0, 1, 2].map(i => { const x = ((t * 50 + i * 360) % 1300) - 110; return `<g transform="translate(${x} ${300 + i * 70})"><path d="M0 0 q 14 -12 28 0 q 14 -12 28 0" stroke="#5A4A4A" stroke-width="5" fill="none"/></g>`; }).join('')}
  `, `<linearGradient id="fsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7A863"/><stop offset=".55" stop-color="#FCD9A0"/><stop offset="1" stop-color="#FFF1D6"/></linearGradient>`);
}

function silvesSVG(t = 0) {
  let merlons = '';
  for (let i = 0; i < 16; i++) merlons += `<rect x="${170 + i * 48}" y="610" width="30" height="40" fill="#A8432E"/>`;
  let trees = '';
  for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) {
    const x = 70 + i * 160 + r * 70, y = 1010 + r * 120;
    let or = '';
    for (let k = 0; k < 5; k++) or += `<circle cx="${x - 40 + (k * 23) % 80}" cy="${y - 30 + (k * 17) % 50 + Math.sin(t * 2 + i + k) * 3}" r="11" fill="#F39A1E"/>`;
    trees += `<rect x="${x - 8}" y="${y + 20}" width="16" height="50" fill="#6B4A32"/><circle cx="${x}" cy="${y}" r="62" fill="#2F6B3A"/>${or}`;
  }
  let rip = '';
  for (let i = 0; i < 9; i++) { const x = ((t * 40 + i * 150) % 1200) - 60; rip += `<rect x="${x}" y="${1350 + (i % 3) * 60}" width="110" height="7" rx="3" fill="#BFE1F2" opacity=".7"/>`; }
  return W2(`<rect width="1080" height="1920" fill="url(#ssk)"/>
   <circle cx="860" cy="${480 - Math.min(t, 30) * 1}" r="58" fill="#FFF6D8"/>
   ${Array.from({ length: 14 }, (_, i) => `<circle cx="${(i * 137) % 1080}" cy="${(i * 71) % 400 + 40}" r="3" fill="#fff" opacity="${0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))}"/>`).join('')}
   <path d="M0 900 Q 300 640 560 690 Q 820 650 1080 860 L1080 1300 L0 1300 Z" fill="#8C6A48"/>
   <rect x="170" y="650" width="760" height="230" fill="#B5503A"/>${merlons}
   <rect x="440" y="520" width="140" height="360" fill="#A8432E"/>${[0, 1, 2].map(i => `<rect x="${445 + i * 48}" y="490" width="30" height="34" fill="#A8432E"/>`).join('')}
   <line x1="510" y1="520" x2="510" y2="400" stroke="#333" stroke-width="6"/>
   <path d="M510 402 Q ${560 + Math.sin(t * 4) * 8} ${410 + Math.sin(t * 4) * 6} 610 405 L610 455 Q ${560 + Math.sin(t * 4 + 1) * 8} ${460} 510 452 Z" fill="#C8202C"/><rect x="510" y="402" width="40" height="52" fill="#1E6B3A"/>
   ${[250, 380, 700, 830].map(x => `<rect x="${x}" y="720" width="28" height="46" rx="14" fill="#5A2A1E"/>`).join('')}
   <rect y="1000" width="1080" height="300" fill="#6E8A4A"/>${trees}
   <rect y="1300" width="1080" height="620" fill="#3E7FA6"/>${rip}
   <path d="M0 1720 L1080 1700 L1080 1920 L0 1920 Z" fill="#C9B58A"/>
  `, `<linearGradient id="ssk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2F5E"/><stop offset=".6" stop-color="#C2667A"/><stop offset="1" stop-color="#F5A56B"/></linearGradient>`);
}
