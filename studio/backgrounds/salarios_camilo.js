// 2026-12-27 19:00 O Urso responde #31 Parte 2
// salariosSVG: payroll office (processamento salarial) at dusk with a big monitor showing a payslip 'RECIBO DE VENCIMENTO' with a blinking red 'KM ACIMA DO LIMITE · IRS' line, a window with city blocks lighting up, filing cabinets, a ticking wall clock and a swinging green lamp
// camiloSVG: Lagos Praia do Camilo-style Algarve cove at golden hour with ochre cliffs, a long zig-zag wooden staircase, turquoise water with rolling foam, a small golden car parked at the cliff top, swaying parasol and flying gulls
function SC_W(body, defs = '') { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920"><defs>${defs}</defs>${body}</svg>`; }
function salariosSVG(t = 0) {
  let win = ''; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const on = Math.sin(t * 0.7 + i * 3 + j * 5) > 0.1; win += `<rect x="${110 + i * 55}" y="${520 + j * 70}" width="30" height="40" fill="${on ? '#FFD97A' : '#2C3A55'}"/>`; }
  const blink = (t % 1) < 0.6;
  const a = t * 6, h = t * 0.5;
  return SC_W(`<rect width="1080" height="1920" fill="#E9DCC5"/><rect y="1380" width="1080" height="540" fill="#8A6A4A"/>
   <rect x="60" y="420" width="420" height="380" fill="url(#dusk)" stroke="#5A4632" stroke-width="18"/>${win}
   <rect x="60" y="600" width="420" height="10" fill="#5A4632"/>
   <g transform="translate(860 470)"><circle r="80" fill="#fff" stroke="#0B2343" stroke-width="10"/><line x1="0" y1="0" x2="${Math.sin(a) * 60}" y2="${-Math.cos(a) * 60}" stroke="#C8202C" stroke-width="6"/><line x1="0" y1="0" x2="${Math.sin(h) * 40}" y2="${-Math.cos(h) * 40}" stroke="#0B2343" stroke-width="10"/></g>
   <g transform="translate(560 620)"><rect width="460" height="400" rx="20" fill="#1B2430"/><rect x="18" y="18" width="424" height="340" rx="8" fill="#F7F9FC"/>
    <rect x="18" y="18" width="424" height="60" fill="#0B2343"/><text x="230" y="58" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#fff">RECIBO DE VENCIMENTO</text>
    <rect x="40" y="100" width="260" height="16" rx="6" fill="#9FB3C8"/><rect x="40" y="135" width="200" height="16" rx="6" fill="#9FB3C8"/><rect x="40" y="170" width="300" height="16" rx="6" fill="#9FB3C8"/>
    <rect x="30" y="215" width="400" height="56" rx="8" fill="${blink ? '#FDE2E2' : '#fff'}" stroke="#C8202C" stroke-width="4"/>
    <text x="230" y="252" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="#C8202C">KM ACIMA DO LIMITE · IRS</text>
    <rect x="40" y="295" width="160" height="16" rx="6" fill="#9FB3C8"/><rect x="200" y="400" width="60" height="70" fill="#1B2430"/><rect x="140" y="465" width="180" height="20" rx="8" fill="#1B2430"/></g>
   <rect x="40" y="1080" width="1000" height="40" fill="#5A4632"/>
   <g transform="translate(110 1120)"><rect width="220" height="420" fill="#9AA6B5"/><rect x="20" y="25" width="180" height="110" fill="#B7C1CC"/><rect x="20" y="155" width="180" height="110" fill="#B7C1CC"/><rect x="20" y="285" width="180" height="110" fill="#B7C1CC"/><rect x="85" y="70" width="50" height="14" rx="6" fill="#5A6B80"/><rect x="85" y="200" width="50" height="14" rx="6" fill="#5A6B80"/><rect x="85" y="330" width="50" height="14" rx="6" fill="#5A6B80"/></g>
   <g transform="translate(330 380) rotate(${Math.sin(t * 1.4) * 6})"><line x1="0" y1="0" x2="0" y2="140" stroke="#333" stroke-width="5"/><path d="M-90 220 Q0 120 90 220 Z" fill="#2E7D4F"/><ellipse cx="0" cy="222" rx="70" ry="14" fill="#FFF3B0"/></g>`,
   `<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B3F7A"/><stop offset="1" stop-color="#F29A6B"/></linearGradient>`);
}
function camiloSVG(t = 0) {
  let gulls = ''; for (let i = 0; i < 3; i++) { const x = ((t * 50 + i * 380) % 1300) - 100, y = 420 + i * 60 + Math.sin(t * 2 + i) * 15; gulls += `<path d="M${x - 26} ${y} Q${x - 12} ${y - 16} ${x} ${y} Q${x + 12} ${y - 16} ${x + 26} ${y}" stroke="#fff" stroke-width="6" fill="none"/>`; }
  let foam = ''; for (let i = 0; i < 4; i++) { const y = 1560 + i * 40 + Math.sin(t * 1.5 + i) * 12; foam += `<path d="M0 ${y} Q270 ${y - 18} 540 ${y} T1080 ${y}" stroke="#E8FBFF" stroke-width="${8 - i}" fill="none" opacity=".8"/>`; }
  let stairs = ''; const pts = [[700, 880], [480, 1000], [700, 1120], [470, 1240], [680, 1360], [520, 1480]];
  for (let i = 0; i < pts.length - 1; i++) stairs += `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[i + 1][0]}" y2="${pts[i + 1][1]}" stroke="#7A4E2A" stroke-width="26" stroke-linecap="round"/><line x1="${pts[i][0]}" y1="${pts[i][1] - 16}" x2="${pts[i + 1][0]}" y2="${pts[i + 1][1] - 16}" stroke="#A8743E" stroke-width="6"/>`;
  return SC_W(`<rect width="1080" height="1920" fill="url(#gsky)"/>
   <circle cx="250" cy="${620 + Math.sin(t * .3) * 5}" r="90" fill="#FFD27A"/>${gulls}
   <rect y="1440" width="1080" height="480" fill="#2BB3B8"/>${foam}
   <path d="M0 780 L300 760 L420 900 L380 1500 L0 1500 Z" fill="#D9893E"/><path d="M60 840 L250 830 L320 1000 L200 1300 L60 1300 Z" fill="#E9A65A" opacity=".7"/>
   <path d="M1080 820 L800 800 L640 880 L760 1500 L1080 1500 Z" fill="#C9742E"/><path d="M1020 880 L850 870 L780 1000 L880 1350 L1020 1350 Z" fill="#E09A50" opacity=".6"/>
   <path d="M380 1500 Q540 1440 760 1500 L760 1540 L380 1540 Z" fill="#F2D49A"/>
   ${stairs}
   <g transform="translate(880 790) scale(.22)"><path d="M-230 -60 L-200 -150 Q-180 -190 -130 -195 L110 -195 Q160 -190 190 -150 L240 -70 L260 -60 Q275 -55 275 -20 L275 10 L-260 10 L-260 -30 Q-258 -55 -230 -60 Z" fill="#E8B84A"/><circle cx="-150" cy="10" r="52" fill="#1B2430"/><circle cx="160" cy="10" r="52" fill="#1B2430"/></g>
   <g transform="translate(560 1500) rotate(${Math.sin(t * 1.6) * 5})"><line x1="0" y1="0" x2="0" y2="-120" stroke="#fff" stroke-width="6"/><path d="M-80 -110 Q0 -170 80 -110 Z" fill="#E2365B"/></g>`,
   `<linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6B26B"/><stop offset=".6" stop-color="#FCE3B0"/><stop offset="1" stop-color="#BFE6F0"/></linearGradient>`);
}
