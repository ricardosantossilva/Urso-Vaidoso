// Backgrounds for 2026-12-20 11:00 (O Urso responde #24 Parte 1):
// esposendeSVG: Esposende-style river-mouth sea bar in a storm, red lighthouse on the breakwater, giant waves and spray, rain, bent tamarisks
// telhadoSVG: storm-battered terracotta tile roof close-up by day, gaps of missing tiles, tiles flying, chimney, bent TV antenna, rain
// empreiteiroSVG: contractor's office (empreiteiro) with a house blueprint, hard hats on hooks, window onto a turning cement mixer and scaffolding, wall calendar and swinging lamp
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function rainSVG(t, n = 60, ang = 0.35, col = 'rgba(220,235,255,.55)') {
  let r = '';
  for (let i = 0; i < n; i++) {
    const x = (i * 97 + t * 900 * ang) % 1240 - 80, y = ((i * 173) + t * 1500) % 2000 - 60;
    r += `<line x1="${x}" y1="${y}" x2="${x - 30 * ang}" y2="${y + 60}" stroke="${col}" stroke-width="3"/>`;
  }
  return r;
}
function esposendeSVG(t = 0) {
  const sw = Math.sin(t * 1.6);
  let waves = '';
  for (let k = 0; k < 4; k++) {
    const y = 1030 + k * 70, ph = t * (1.2 + k * 0.3) + k;
    let d = `M -40 ${y}`;
    for (let x = -40; x <= 1120; x += 40) d += ` L ${x} ${y + Math.sin(x / 90 + ph) * (26 - k * 4)}`;
    d += ` L 1120 1920 L -40 1920 Z`;
    waves += `<path d="${d}" fill="${['#3C5868', '#47677A', '#557A8C', '#6B8E9C'][k]}"/>`;
  }
  const crash = (Math.sin(t * 1.3) + 1) / 2; // big wave hitting the lighthouse
  let spray = '';
  for (let i = 0; i < 14; i++) {
    const a = -Math.PI / 2 + (i - 7) * 0.16, r = 60 + crash * 260 * (0.6 + (i % 3) * 0.2);
    spray += `<circle cx="${760 + Math.cos(a) * r}" cy="${880 + Math.sin(a) * r * 1.3}" r="${26 + (i % 4) * 10}" fill="rgba(240,248,255,${0.85 - crash * 0.4})"/>`;
  }
  const tam = (x, s) => `<g transform="translate(${x} 1530) scale(${s}) rotate(${sw * 6 + 8})"><rect x="-10" y="-200" width="20" height="200" fill="#5B4632"/><ellipse cx="40" cy="-220" rx="120" ry="60" fill="#5E7F55"/><ellipse cx="80" cy="-180" rx="90" ry="40" fill="#6E9163"/></g>`;
  return W(`<rect width="1080" height="1920" fill="url(#esk)"/>
   ${[0, 1, 2, 3].map(i => `<ellipse cx="${(i * 330 + t * 40) % 1400 - 160}" cy="${520 + (i % 2) * 90}" rx="260" ry="70" fill="#5F6E7B" opacity=".7"/>`).join('')}
   <rect x="0" y="960" width="1080" height="60" fill="#55707F"/>
   <path d="M 420 1010 L 1080 900 L 1080 960 L 430 1040 Z" fill="#6D6A63"/>
   <g transform="translate(860 700)"><rect x="-40" y="0" width="80" height="230" fill="#F3F0EA"/><rect x="-40" y="40" width="80" height="40" fill="#C8202C"/><rect x="-40" y="130" width="80" height="40" fill="#C8202C"/><rect x="-55" y="-20" width="110" height="24" fill="#2B2B2B"/><rect x="-30" y="-70" width="60" height="52" fill="#FFE08A" opacity="${0.6 + 0.4 * Math.abs(Math.sin(t * 2))}"/><path d="M-38 -70 L0 -110 L38 -70 Z" fill="#C8202C"/>
     <path d="M 0 -45 L ${-700} ${-160 + Math.sin(t) * 60} L ${-700} ${-40 + Math.sin(t) * 60} Z" fill="rgba(255,236,160,.18)"/></g>
   ${spray}${waves}
   <path d="M -40 1500 Q 300 1440 1120 1480 L 1120 1920 L -40 1920 Z" fill="#C9B98F"/>
   <path d="M -40 1560 Q 400 1520 1120 1560 L 1120 1920 L -40 1920 Z" fill="#B8A77D"/>
   ${tam(110, 1.1)}${tam(980, 0.9)}
   <g transform="translate(300 1520)"><rect x="-4" y="-150" width="8" height="150" fill="#3A3A3A"/><rect x="-80" y="-200" width="160" height="60" rx="8" fill="#C8202C"/><text x="0" y="-160" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#fff">BARRA FECHADA</text></g>
   ${rainSVG(t, 70, 0.5)}`,
    `<linearGradient id="esk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E4954"/><stop offset=".5" stop-color="#6A7784"/><stop offset="1" stop-color="#8C98A2"/></linearGradient>`);
}
function telhadoSVG(t = 0) {
  // diagonal roof of terracotta canal tiles, some missing
  let tiles = '';
  const missing = new Set(['3-2', '4-5', '2-7', '5-3', '6-6', '1-4']);
  for (let r = 0; r < 9; r++) for (let c = 0; c < 11; c++) {
    const x = c * 110 - 40 + (r % 2) * 20, y = 940 + r * 110 - c * 30;
    if (missing.has(`${r}-${c}`)) { tiles += `<rect x="${x}" y="${y}" width="100" height="100" fill="#3B2A22"/><rect x="${x}" y="${y + 60}" width="100" height="10" fill="#6B4A32"/>`; continue; }
    tiles += `<path d="M ${x} ${y + 100} L ${x} ${y + 20} Q ${x + 50} ${y - 20} ${x + 100} ${y + 20} L ${x + 100} ${y + 100} Z" fill="${(r + c) % 3 ? '#C4623D' : '#B3552F'}"/><path d="M ${x + 15} ${y + 30} Q ${x + 50} ${y} ${x + 85} ${y + 30}" fill="none" stroke="#DE8558" stroke-width="6"/>`;
  }
  let fly = '';
  for (let i = 0; i < 5; i++) {
    const p = (t * 0.45 + i / 5) % 1, x = -100 + p * 1300, y = 760 - Math.sin(p * Math.PI) * 300 + i * 40;
    fly += `<g transform="translate(${x} ${y}) rotate(${p * 720 + i * 40})"><path d="M -40 20 L -40 -10 Q 0 -40 40 -10 L 40 20 Z" fill="#C4623D"/></g>`;
  }
  const bend = Math.sin(t * 2.2) * 10 + 25;
  return W(`<rect width="1080" height="1920" fill="url(#tsk)"/>
   ${[0, 1, 2].map(i => `<ellipse cx="${(i * 420 + t * 70) % 1500 - 200}" cy="${470 + i * 70}" rx="300" ry="80" fill="#6C7884" opacity=".75"/>`).join('')}
   <g transform="translate(120 1000)"><rect x="-70" y="-240" width="140" height="240" fill="#E9E0D0"/><rect x="-85" y="-260" width="170" height="30" fill="#BFB29C"/>
    ${[0, 1, 2].map(i => { const p = (t * 0.6 + i / 3) % 1; return `<circle cx="${p * 300}" cy="${-290 - p * 80}" r="${30 + p * 40}" fill="#C9CED3" opacity="${0.7 - p * 0.6}"/>`; }).join('')}</g>
   ${tiles}
   <g transform="translate(860 700) rotate(${bend})"><rect x="-6" y="0" width="12" height="260" fill="#8D959C"/><rect x="-120" y="20" width="240" height="10" fill="#8D959C"/><rect x="-90" y="60" width="180" height="10" fill="#8D959C"/><rect x="-60" y="100" width="120" height="10" fill="#8D959C"/></g>
   ${fly}
   <rect x="0" y="1560" width="1080" height="360" fill="#A9472A"/><rect x="0" y="1560" width="1080" height="24" fill="#7E3420"/>
   ${rainSVG(t, 70, 0.6)}`,
    `<linearGradient id="tsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A5560"/><stop offset="1" stop-color="#9AA4AC"/></linearGradient>`);
}
function empreiteiroSVG(t = 0) {
  const sw = Math.sin(t * 1.8) * 8, drum = t * 120;
  const hat = (x, c) => `<g transform="translate(${x} 960)"><rect x="-4" y="-40" width="8" height="30" fill="#555"/><path d="M -60 20 Q -60 -40 0 -40 Q 60 -40 60 20 Z" fill="${c}"/><rect x="-75" y="14" width="150" height="14" rx="6" fill="${c}"/></g>`;
  return W(`<rect width="1080" height="1920" fill="#E7DCC7"/>
   <rect x="0" y="380" width="1080" height="20" fill="#CDBFA4"/>
   <g transform="translate(60 450)"><rect width="460" height="380" fill="#9CC7E3" stroke="#6B4A32" stroke-width="16"/>
    <rect x="8" y="230" width="444" height="142" fill="#C9B98F"/>
    ${[0, 1, 2, 3].map(i => `<rect x="${40 + i * 0}" y="${60 + i * 50}" width="200" height="6" fill="#7A7A7A"/>`).join('')}<rect x="40" y="60" width="6" height="200" fill="#7A7A7A"/><rect x="234" y="60" width="6" height="200" fill="#7A7A7A"/>
    <g transform="translate(340 250)"><rect x="-60" y="30" width="130" height="40" fill="#E8A93A"/><circle cx="-40" cy="80" r="18" fill="#333"/><circle cx="50" cy="80" r="18" fill="#333"/>
     <g transform="rotate(${-25})"><ellipse cx="0" cy="0" rx="70" ry="45" fill="#D8D8D8"/>${[0, 1, 2].map(i => `<line x1="${-60 + ((drum / 3 + i * 40) % 120)}" y1="-40" x2="${-80 + ((drum / 3 + i * 40) % 120)}" y2="40" stroke="#E8A93A" stroke-width="10"/>`).join('')}</g></g>
    <line x1="230" y1="0" x2="230" y2="380" stroke="#6B4A32" stroke-width="10"/></g>
   <g transform="translate(600 440)"><rect width="420" height="300" fill="#2F5F8F"/>${[0, 1, 2, 3, 4, 5].map(i => `<line x1="0" y1="${i * 60}" x2="420" y2="${i * 60}" stroke="#4E7DAD" stroke-width="2"/><line x1="${i * 84}" y1="0" x2="${i * 84}" y2="300" stroke="#4E7DAD" stroke-width="2"/>`).join('')}
    <path d="M 110 230 L 110 130 L 210 60 L 310 130 L 310 230 Z" fill="none" stroke="#fff" stroke-width="6"/><rect x="185" y="170" width="50" height="60" fill="none" stroke="#fff" stroke-width="5"/><text x="210" y="280" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#fff">PLANTA · TELHADO</text></g>
   ${hat(640, '#F2C230')}${hat(800, '#F08A24')}${hat(960, '#FFFFFF')}
   <g transform="translate(330 400) rotate(${sw})"><line x1="0" y1="0" x2="0" y2="0" stroke="#333" stroke-width="4"/></g>
   <g transform="translate(540 380) rotate(${sw})"><line x1="0" y1="0" x2="0" y2="60" stroke="#333" stroke-width="4"/><path d="M -50 100 L -30 60 L 30 60 L 50 100 Z" fill="#2E6B4F"/><ellipse cx="0" cy="102" rx="30" ry="8" fill="#FFE9A8"/></g>
   <rect x="0" y="1080" width="1080" height="840" fill="#B98E5F"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="0" y1="${1120 + i * 120}" x2="1080" y2="${1120 + i * 120}" stroke="#A67C50" stroke-width="5"/>`).join('')}
   <g transform="translate(150 1080)"><rect x="-90" y="-120" width="180" height="120" fill="#C4623D"/>${[0, 1, 2].map(i => `<path d="M ${-90} ${-120 + i * 40 + 40} Q 0 ${-120 + i * 40} 90 ${-120 + i * 40 + 40}" fill="none" stroke="#DE8558" stroke-width="6"/>`).join('')}<text x="0" y="-130" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#6B4A32">TELHAS</text></g>
   <g transform="translate(930 1080)"><rect x="-80" y="-100" width="160" height="100" fill="#D8CFC0"/><rect x="-80" y="-200" width="160" height="100" fill="#CFC5B4"/><text x="0" y="-40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#6B6B6B">CIMENTO</text></g>`);
}
