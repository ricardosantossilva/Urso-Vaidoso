// 2027-01-01 11:00 O Urso responde #36 Parte 1: reuniaoSVG (company meeting room (sala de reuniões) on New Year's morning with a big wall screen showing a falling 'IRC 19% → 18%' bar chart with a bobbing green down arrow, a window onto city blocks with a rising winter sun, a long wooden table with laptops and coffee cups with steam, a ticking wall clock and a swaying potted plant), carpintariaSVG (family carpentry workshop (carpintaria) with a spinning circular saw, drifting sawdust, a workbench with planks and tools on a pegboard, a swinging hanging lamp, stacked timber and a navy 'CARPINTARIA · LDA' sign)
const WB = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function reuniaoSVG(t = 0) {
  const sunY = 700 - Math.min(1, t / 20) * 60;
  let blocks = '';
  [[80, 560, 90, 260], [180, 600, 70, 220], [260, 530, 110, 290], [380, 590, 80, 230]].forEach(([x, y, w, h], i) => {
    blocks += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#5E7A99"/>`;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) { const on = Math.sin(t * 1.3 + i * 3 + r * 2 + c) > 0.2; blocks += `<rect x="${x + 14 + c * (w / 2 - 6)}" y="${y + 20 + r * 40}" width="${w / 2 - 24}" height="22" fill="${on ? '#FFE9A0' : '#3E5673'}"/>`; }
  });
  const h19 = 300, h18 = 300 * (18 / 19) - 20 - Math.sin(t * 2) * 6;
  const arrowY = 520 + Math.sin(t * 3) * 14;
  const ang = t * 6;
  const leaf = Math.sin(t * 1.5) * 4;
  const steam = [0, 1].map(i => { const p = ((t * 0.6 + i * 0.5) % 1); return `<path d="M${820 + i * 30} ${1300 - p * 90} q 12 -20 0 -40" stroke="#fff" stroke-width="6" fill="none" opacity="${0.6 * (1 - p)}"/>`; }).join('');
  return WB(`<rect width="1080" height="1920" fill="#E9E1D3"/>
  <rect x="0" y="0" width="1080" height="160" fill="#D9CFBE"/>
  <rect x="40" y="420" width="420" height="520" fill="#9CC7EA" stroke="#5A4634" stroke-width="16"/>
  <circle cx="330" cy="${sunY}" r="60" fill="#FFD45C"/>
  ${blocks}
  <rect x="40" y="680" width="420" height="10" fill="#5A4634"/><rect x="244" y="420" width="10" height="520" fill="#5A4634"/>
  <rect x="510" y="400" width="530" height="560" rx="16" fill="#0B2343"/>
  <rect x="530" y="420" width="490" height="520" rx="8" fill="#13335E"/>
  <text x="775" y="490" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="52" fill="#fff">TAXA DE IRC</text>
  <rect x="600" y="${880 - h19}" width="130" height="${h19}" rx="10" fill="#C8202C"/>
  <rect x="820" y="${880 - h18}" width="130" height="${h18}" rx="10" fill="#2FA36B"/>
  <text x="665" y="${860 - h19}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="50" fill="#fff">19%</text>
  <text x="885" y="${860 - h18}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="50" fill="#FFD45C">18%</text>
  <text x="665" y="920" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="30" fill="#9FB3C8">2026</text>
  <text x="885" y="920" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="30" fill="#9FB3C8">2027</text>
  <path d="M760 ${arrowY} l 40 0 l 0 60 l 24 0 l -44 50 l -44 -50 l 24 0 z" fill="#6FE3C0"/>
  <g transform="translate(1010 1095) scale(.6)"><circle r="70" fill="#fff" stroke="#0B2343" stroke-width="10"/><line x1="0" y1="0" x2="0" y2="-48" stroke="#0B2343" stroke-width="8" transform="rotate(${ang})"/><line x1="0" y1="0" x2="30" y2="0" stroke="#0B2343" stroke-width="10"/></g>
  <rect x="0" y="1180" width="1080" height="740" fill="#B9A58C"/>
  <rect x="-40" y="1240" width="1160" height="90" rx="20" fill="#7A5232"/>
  <rect x="140" y="1180" width="180" height="70" rx="8" fill="#2B3440"/><rect x="150" y="1188" width="160" height="50" fill="#9FC4E8"/>
  <rect x="560" y="1180" width="180" height="70" rx="8" fill="#2B3440"/><rect x="570" y="1188" width="160" height="50" fill="#9FC4E8"/>
  <rect x="800" y="1250" width="50" height="50" rx="8" fill="#fff"/>${steam}
  <g transform="translate(60 1180) rotate(${leaf})"><rect x="-30" y="-10" width="60" height="70" fill="#C8602C"/><ellipse cx="-30" cy="-60" rx="30" ry="60" fill="#2FA36B"/><ellipse cx="25" cy="-80" rx="26" ry="70" fill="#3DBA7A"/><ellipse cx="0" cy="-110" rx="22" ry="60" fill="#2FA36B"/></g>`);
}

function carpintariaSVG(t = 0) {
  let dust = '';
  for (let i = 0; i < 26; i++) { const p = ((t * 0.15 + i * 0.037) % 1); const x = (i * 131) % 1080 + Math.sin(t + i) * 20; const y = 1100 - p * 800; dust += `<circle cx="${x}" cy="${y}" r="${3 + i % 4}" fill="#F3D9A4" opacity="${0.7 * Math.sin(p * Math.PI)}"/>`; }
  const lamp = Math.sin(t * 1.6) * 8;
  const saw = t * 720;
  let teeth = ''; for (let k = 0; k < 24; k++) teeth += `<polygon points="0,-118 10,-100 -10,-100" transform="rotate(${k * 15})" fill="#C9CED6"/>`;
  let tools = '';
  [['#C8202C', 'M0 0 h20 v120 h-20 z M-20 -20 h60 v30 h-60 z'], ['#0B2343', 'M0 0 h14 v140 h-14 z'], ['#E0A030', 'M0 0 h70 v20 h-70 z M25 20 h20 v110 h-20 z']].forEach(([c, d], i) => tools += `<path d="${d}" transform="translate(${620 + i * 120} ${560})" fill="${c}"/>`);
  let holes = ''; for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) holes += `<circle cx="${590 + c * 48}" cy="${520 + r * 44}" r="5" fill="#8A6A48"/>`;
  return WB(`<rect width="1080" height="1920" fill="#CFA979"/>
  ${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 120}" y="0" width="116" height="1180" fill="${i % 2 ? '#C49C6B' : '#CFA979'}"/>`).join('')}
  <rect x="250" y="390" width="580" height="84" rx="14" fill="#0B2343"/><text x="540" y="448" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="44" letter-spacing="4" fill="#FFD45C">CARPINTARIA · LDA</text>
  <rect x="570" y="500" width="460" height="300" fill="#B08A5E"/>${holes}${tools}
  <g transform="translate(300 90) rotate(${lamp})"><line x1="0" y1="0" x2="0" y2="330" stroke="#333" stroke-width="6"/><path d="M-80 380 Q0 300 80 380 Z" fill="#2F6B4A"/><ellipse cx="0" cy="384" rx="30" ry="12" fill="#FFF3B0"/><path d="M-60 384 L-220 820 L220 820 L60 384 Z" fill="#FFF3B0" opacity=".16"/></g>
  <g>${[0, 1, 2, 3].map(i => `<rect x="30" y="${560 + i * 70}" width="460" height="52" rx="8" fill="${i % 2 ? '#A8743F' : '#B9864F'}"/>`).join('')}</g>
  <rect x="0" y="1180" width="1080" height="740" fill="#8E6A46"/>
  ${Array.from({ length: 8 }, (_, i) => `<rect x="0" y="${1180 + i * 92}" width="1080" height="4" fill="#7A5A3A"/>`).join('')}
  <rect x="80" y="1040" width="920" height="60" rx="10" fill="#6B4A2E"/><rect x="110" y="1100" width="40" height="160" fill="#5A3D25"/><rect x="930" y="1100" width="40" height="160" fill="#5A3D25"/>
  <rect x="180" y="1000" width="380" height="40" rx="6" fill="#E3B877"/>
  <g transform="translate(760 1010)"><g transform="rotate(${saw})"><circle r="104" fill="#AEB6C0"/>${teeth}<circle r="20" fill="#555"/></g></g>
  <rect x="600" y="1020" width="320" height="30" fill="#6B4A2E"/>
  ${dust}`);
}
