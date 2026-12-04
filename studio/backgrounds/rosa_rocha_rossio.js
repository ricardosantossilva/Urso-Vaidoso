// New backgrounds (2026-12-04 11:00): rosaSVG (Cais do Sodré pink street at night), rochaSVG (Praia da Rocha cliffs at sunset), rossioSVG (Rossio-style neo-Manueline station facade with big clock)
const W = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function rosaSVG(t = 0) {
  // pink painted street at night, umbrellas strung overhead, bar signs blinking, old facades
  const win = (x, y, on) => `<rect x="${x}" y="${y}" width="70" height="110" rx="6" fill="${on ? '#FFD98A' : '#3A2E4A'}"/><rect x="${x - 8}" y="${y + 110}" width="86" height="12" fill="#2A2238"/>`;
  let wins = '';
  [[60, 420], [200, 420], [60, 600], [200, 600], [780, 440], [920, 440], [780, 620], [920, 620]].forEach(([x, y], i) => {
    const on = Math.sin(t * 0.9 + i * 1.7) > -0.3; wins += win(x, y, on);
  });
  let umb = '';
  const cols = ['#FF6FA8', '#FFD45C', '#5DD3E0', '#B48CFF', '#FF8A5C'];
  for (let i = 0; i < 9; i++) {
    const x = 90 + i * 112, y = 760 + (i % 2) * 40 + Math.sin(t * 2 + i) * 8, r = Math.sin(t * 1.5 + i) * 6;
    umb += `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-50 0 Q 0 -50 50 0 Z" fill="${cols[i % 5]}"/><line x1="0" y1="0" x2="0" y2="22" stroke="#222" stroke-width="4"/></g>`;
  }
  const blink = Math.sin(t * 5) > 0 ? 1 : 0.35;
  return W(`<rect width="1080" height="1920" fill="url(#rsk)"/>
   <rect x="0" y="380" width="300" height="760" fill="#C9A27A"/><rect x="0" y="370" width="300" height="20" fill="#8E6B4E"/>
   <rect x="760" y="400" width="320" height="740" fill="#9DB6C8"/><rect x="760" y="390" width="320" height="20" fill="#6E8799"/>
   <rect x="300" y="500" width="460" height="640" fill="#6B5A7A"/>${[0, 1, 2].map(i => `<rect x="${340 + i * 140}" y="560" width="90" height="130" rx="40" fill="#FFCF7A" opacity="${0.6 + 0.4 * Math.sin(t * 2 + i)}"/>`).join('')}
   ${wins}
   <line x1="0" y1="740" x2="1080" y2="760" stroke="#333" stroke-width="3"/><line x1="0" y1="790" x2="1080" y2="800" stroke="#333" stroke-width="3"/>
   ${umb}
   <g transform="translate(150 960)"><rect x="-110" y="-40" width="220" height="80" rx="14" fill="#1E1630" stroke="#FF6FA8" stroke-width="6" opacity="${blink}"/><text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#FF6FA8" opacity="${blink}">BAR</text></g>
   <g transform="translate(920 980)"><circle r="46" fill="#1E1630" stroke="#5DD3E0" stroke-width="6"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#5DD3E0">♪</text></g>
   <path d="M0 1140 L1080 1140 L1080 1920 L0 1920 Z" fill="#E86A9E"/>
   ${Array.from({ length: 8 }, (_, i) => `<path d="M${-100 + i * 170} 1920 L${380 + i * 40} 1140" stroke="#F49BC1" stroke-width="10"/>`).join('')}
   ${[0, 1, 2].map(i => `<ellipse cx="${(i * 360 + t * 40) % 1200 - 60}" cy="${1500 + i * 120}" rx="70" ry="14" fill="#FFFFFF" opacity="0.18"/>`).join('')}
   <g transform="translate(540 1135)"><rect x="-14" y="-260" width="12" height="260" fill="#222"/><circle cx="-8" cy="-270" r="22" fill="#FFE7A0" opacity="${0.8 + 0.2 * Math.sin(t * 7)}"/></g>`,
   `<linearGradient id="rsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#160F2E"/><stop offset="1" stop-color="#4A2A5E"/></linearGradient>`);
}

function rochaSVG(t = 0) {
  // Praia da Rocha style: golden cliffs, rock stacks, sunset sea, beach umbrellas swaying, gulls
  let waves = '';
  for (let i = 0; i < 5; i++) { const y = 1010 + i * 34, o = Math.sin(t * 2 + i) * 30; waves += `<path d="M${-40 + o} ${y} q 70 -16 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0" stroke="#FFE0B0" stroke-width="5" fill="none" opacity="0.55"/>`; }
  let gulls = '';
  for (let i = 0; i < 3; i++) { const x = (t * 60 + i * 380) % 1200 - 60, y = 470 + i * 50 + Math.sin(t * 3 + i) * 12; gulls += `<path d="M${x - 24} ${y} q 12 -14 24 0 q 12 -14 24 0" stroke="#3A2A2A" stroke-width="5" fill="none"/>`; }
  let umbs = '';
  ['#E2365B', '#2FA3C9', '#FFD45C', '#2FA36B'].forEach((c, i) => {
    const x = 160 + i * 250, y = 1240 + (i % 2) * 50, r = Math.sin(t * 2.2 + i) * 5;
    umbs += `<g transform="translate(${x} ${y}) rotate(${r})"><line x1="0" y1="0" x2="0" y2="130" stroke="#5A4030" stroke-width="7"/><path d="M-95 0 Q 0 -80 95 0 Z" fill="${c}"/><path d="M-95 0 Q -48 -50 0 0 Q 48 -50 95 0" fill="none" stroke="#fff" stroke-width="5"/></g>`;
  });
  const sunY = 860 + Math.sin(t * 0.3) * 6;
  return W(`<rect width="1080" height="1920" fill="url(#rch)"/>
   <circle cx="560" cy="${sunY}" r="120" fill="#FFD27A"/><circle cx="560" cy="${sunY}" r="170" fill="#FFD27A" opacity="0.25"/>
   ${gulls}
   <rect y="960" width="1080" height="230" fill="#2E7FA8"/><rect y="960" width="1080" height="230" fill="url(#sea)"/>${waves}
   <path d="M560 965 L520 1180 L600 1180 Z" fill="#FFD27A" opacity="0.35"/>
   <path d="M0 620 L120 600 L230 680 L300 760 L340 1000 L310 1190 L0 1190 Z" fill="#D98A45"/><path d="M0 700 L150 690 L250 800 L280 1190 L0 1190 Z" fill="#B96A33"/>
   <path d="M1080 650 L960 640 L880 720 L840 900 L860 1190 L1080 1190 Z" fill="#D98A45"/><path d="M1080 760 L990 760 L920 880 L930 1190 L1080 1190 Z" fill="#B96A33"/>
   <path d="M700 1000 L720 900 L760 880 L790 930 L800 1010 Z" fill="#C97A3D"/><path d="M380 1020 L395 960 L425 950 L440 1020 Z" fill="#C97A3D"/>
   <rect y="1180" width="1080" height="740" fill="#F1D3A0"/>
   <path d="M0 1180 q 270 30 540 0 t 540 0 L1080 1205 L0 1205 Z" fill="#FFFFFF" opacity="${0.5 + 0.3 * Math.sin(t * 2)}"/>
   ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 173) % 1080}" cy="${1230 + (i * 89) % 680}" r="3" fill="#D8B47E"/>`).join('')}
   ${umbs}`,
   `<linearGradient id="rch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B4B8A"/><stop offset="0.45" stop-color="#F08A5D"/><stop offset="1" stop-color="#FFD9A0"/></linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F08A5D" stop-opacity="0.45"/><stop offset="1" stop-color="#1F5F86" stop-opacity="0"/></linearGradient>`);
}

function rossioSVG(t = 0) {
  // Rossio-style neo-Manueline station facade: two horseshoe portals, carved stone, big clock with moving hands, pigeons, calçada
  const ang = t * 36, angH = t * 3;
  let pig = '';
  for (let i = 0; i < 4; i++) { const hop = Math.abs(Math.sin(t * 4 + i * 1.3)) * 14; pig += `<g transform="translate(${150 + i * 230} ${1330 - hop})"><ellipse rx="26" ry="16" fill="#8C93A3"/><circle cx="20" cy="-14" r="11" fill="#7A8192"/><path d="M30 -14 l10 3 l-10 3 Z" fill="#E8A93A"/></g>`; }
  const arch = x => `<g transform="translate(${x} 900)"><path d="M-110 300 L-110 60 Q -110 -90 0 -110 Q 110 -90 110 60 L110 300 Z" fill="#2A2A35"/><path d="M-110 300 L-110 60 Q -110 -90 0 -110 Q 110 -90 110 60 L110 300" fill="none" stroke="#B9A880" stroke-width="18"/><rect x="-80" y="40" width="160" height="260" fill="#FFD98A" opacity="${0.35 + 0.15 * Math.sin(t * 3 + x)}"/></g>`;
  return W(`<rect width="1080" height="1920" fill="url(#rsy)"/>
   <rect x="80" y="420" width="920" height="800" fill="#E6DCC4"/>
   ${[100, 260, 420, 580, 740, 900].map(x => `<path d="M${x} 420 l40 -50 l40 50 Z" fill="#D6C9AA"/>`).join('')}
   ${[90, 980].map(x => `<rect x="${x - 10}" y="380" width="30" height="840" fill="#D6C9AA"/><path d="M${x - 10} 380 l15 -60 l15 60 Z" fill="#C7B88F"/>`).join('')}
   <g transform="translate(540 600)"><circle r="120" fill="#FBF5EA" stroke="#8E7B55" stroke-width="16"/>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="-4" y="-108" width="8" height="22" fill="#2A2A35" transform="rotate(${i * 30})"/>`).join('')}
    <rect x="-5" y="-70" width="10" height="70" rx="4" fill="#2A2A35" transform="rotate(${angH})"/>
    <rect x="-3" y="-100" width="6" height="100" rx="3" fill="#C8202C" transform="rotate(${ang})"/><circle r="10" fill="#2A2A35"/></g>
   ${arch(330)}${arch(750)}
   <rect x="80" y="1200" width="920" height="24" fill="#C7B88F"/>
   <rect y="1224" width="1080" height="696" fill="#EDEDE8"/>
   ${Array.from({ length: 9 }, (_, i) => `<path d="M-40 ${1300 + i * 70} q 70 -24 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0" stroke="#2A2A35" stroke-width="12" fill="none" opacity="0.8"/>`).join('')}
   ${pig}`,
   `<linearGradient id="rsy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FB8E0"/><stop offset="1" stop-color="#F6E6C8"/></linearGradient>`);
}
