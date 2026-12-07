// Backgrounds 2026-12-07 19:00 O Urso responde #18 Parte 2 (pension supplement, two pensions)
// estremozSVG: Estremoz-style white marble main square (Rossio) at golden hour with the castle keep on the hill
// belmonteSVG: Belmonte-style granite village street at night with Christmas star lights and smoking chimneys
const W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;

function estremozSVG(t = 0) {
  const flag = Math.sin(t * 5) * 8;
  const orange = (x, y, k) => { const sw = Math.sin(t * 1.4 + k) * 3; let fr = ''; for (let i = 0; i < 7; i++) { const a = i * 0.9 + k; fr += `<circle cx="${Math.cos(a) * 55}" cy="${-90 + Math.sin(a) * 40 + Math.sin(t * 2 + i) * 3}" r="11" fill="#F28C1E"/>`; } return `<g transform="translate(${x} ${y}) rotate(${sw})"><rect x="-10" y="-40" width="20" height="120" fill="#6B4A32"/><circle cx="0" cy="-90" r="85" fill="#2F6A33"/><circle cx="-30" cy="-110" r="50" fill="#3E7D3A"/>${fr}</g>`; };
  let drops = '';
  for (let i = 0; i < 10; i++) { const p = ((t * 1.2 + i / 10) % 1); const sd = i % 2 ? 1 : -1; drops += `<circle cx="${540 + sd * p * 90}" cy="${1240 - Math.sin(p * Math.PI) * 110}" r="7" fill="#BFE3F5" opacity="${1 - p * .6}"/>`; }
  const house = (x, w, h, c, k) => { let win = ''; for (let i = 0; i < 3; i++) { const on = Math.sin(t * .8 + k + i * 2) > 0.3; win += `<rect x="${x + 25 + i * (w - 50) / 3}" y="${1060 - h + 50}" width="40" height="60" fill="${on ? '#FFD45C' : '#5A6B80'}" stroke="${c}" stroke-width="6"/>`; } return `<rect x="${x}" y="${1060 - h}" width="${w}" height="${h}" fill="#F7F3EA"/><rect x="${x}" y="${1060 - h}" width="${w}" height="14" fill="${c}"/><rect x="${x}" y="1040" width="${w}" height="20" fill="${c}"/>${win}`; };
  return W2(`<rect width="1080" height="1920" fill="url(#skyE)"/>
   <circle cx="200" cy="420" r="${90 + Math.sin(t * 2) * 6}" fill="#FFE2A0" opacity=".9"/>
   <path d="M0 860 Q 300 700 600 760 Q 850 810 1080 720 L1080 1000 L0 1000 Z" fill="#B9A36A"/>
   <g transform="translate(700 560)"><rect x="-60" y="0" width="120" height="260" fill="#EDE6D6"/><rect x="-80" y="-30" width="160" height="40" fill="#DCD3C0"/>${[-70, -35, 0, 35].map(x => `<rect x="${x}" y="-60" width="30" height="34" fill="#DCD3C0"/>`).join('')}<rect x="-14" y="60" width="28" height="50" fill="#5A4630"/><line x1="0" y1="-60" x2="0" y2="-160" stroke="#3C3F46" stroke-width="6"/><path d="M0 -160 Q 40 ${-150 + flag} 80 -150 Q 40 ${-130 + flag} 0 -120 Z" fill="#C8202C"/></g>
   ${house(-20, 300, 260, '#2E6FB5', 0)}${house(290, 260, 220, '#E0B03A', 1)}${house(560, 280, 240, '#2E6FB5', 2)}${house(850, 260, 270, '#E0B03A', 3)}
   <rect y="1060" width="1080" height="860" fill="#ECE7DC"/>
   ${Array.from({ length: 9 }, (_, i) => `<line x1="${i * 135}" y1="1060" x2="${i * 135 - 300 + i * 70}" y2="1920" stroke="#D3CCBD" stroke-width="5"/>`).join('')}
   ${Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${1100 + i * i * 18}" x2="1080" y2="${1100 + i * i * 18}" stroke="#D3CCBD" stroke-width="4"/>`).join('')}
   <ellipse cx="540" cy="1290" rx="170" ry="40" fill="#D8D2C4"/><rect x="380" y="1240" width="320" height="50" fill="#F4F1EA"/><rect x="525" y="1150" width="30" height="100" fill="#F4F1EA"/><ellipse cx="540" cy="1150" rx="50" ry="14" fill="#E3DED2"/>
   ${drops}
   ${orange(90, 1180, 0)}${orange(990, 1180, 2)}`,
    `<linearGradient id="skyE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6B66A"/><stop offset=".5" stop-color="#FAD9A0"/><stop offset="1" stop-color="#FCEBC8"/></linearGradient>`);
}

function belmonteSVG(t = 0) {
  let stars = '';
  for (let i = 0; i < 30; i++) { const x = (i * 137) % 1080, y = 380 + (i * 71) % 420; stars += `<circle cx="${x}" cy="${y}" r="${2 + (i % 3)}" fill="#fff" opacity="${.4 + .6 * Math.abs(Math.sin(t * 2 + i))}"/>`; }
  let snow = '';
  for (let i = 0; i < 40; i++) { const x = ((i * 97 + Math.sin(t + i) * 30) % 1080 + 1080) % 1080, y = ((i * 53 + t * 60) % 1500) + 380; snow += `<circle cx="${x}" cy="${y}" r="${3 + i % 3}" fill="#fff" opacity=".8"/>`; }
  const smoke = (x, y, k) => { let s = ''; for (let i = 0; i < 4; i++) { const p = ((t * .4 + i / 4 + k) % 1); s += `<circle cx="${x + Math.sin(p * 6 + k) * 20}" cy="${y - p * 160}" r="${14 + p * 26}" fill="#C9D2DE" opacity="${.5 * (1 - p)}"/>`; } return s; };
  const house = (x, w, h, k) => { const on = Math.sin(t * .7 + k * 1.7) > -0.3; let blocks = ''; for (let r = 0; r < h / 40; r++) blocks += `<line x1="${x}" y1="${1080 - r * 40}" x2="${x + w}" y2="${1080 - r * 40}" stroke="#7E7A72" stroke-width="3"/>`; return `<rect x="${x}" y="${1080 - h}" width="${w}" height="${h}" fill="#A39E92"/>${blocks}<path d="M${x - 20} ${1080 - h} L${x + w / 2} ${1080 - h - 90} L${x + w + 20} ${1080 - h} Z" fill="#8E3B2A"/><rect x="${x + w - 60}" y="${1080 - h - 110}" width="34" height="70" fill="#7E7A72"/>${smoke(x + w - 43, 1080 - h - 120, k)}<rect x="${x + w / 2 - 40}" y="${1080 - h + 60}" width="80" height="90" fill="${on ? '#FFC85C' : '#3A4558'}" stroke="#5A4630" stroke-width="8"/>`; };
  let bulbs = '';
  for (let i = 0; i < 12; i++) { const x = 20 + i * 92, y = 900 + Math.sin(i / 11 * Math.PI) * 60; const c = ['#FFD45C', '#E2365B', '#5CC8FF', '#7CDB6A'][(i + Math.floor(t * 3)) % 4]; bulbs += `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/><circle cx="${x}" cy="${y}" r="26" fill="${c}" opacity=".25"/>`; }
  const sr = t * 30;
  return W2(`<rect width="1080" height="1920" fill="url(#skyB)"/>${stars}
   <circle cx="880" cy="470" r="60" fill="#F4F0DC"/><circle cx="905" cy="455" r="55" fill="#1B2A4A"/>
   ${house(-30, 320, 300, 0)}${house(330, 300, 260, 1)}${house(680, 420, 320, 2)}
   <path d="M20 900 Q 540 1020 1060 900" stroke="#2B2B2B" stroke-width="3" fill="none"/>${bulbs}
   <g transform="translate(540 820) rotate(${sr})"><path d="M0 -50 L12 -14 L50 -14 L19 8 L30 45 L0 22 L-30 45 L-19 8 L-50 -14 L-12 -14 Z" fill="#FFD45C"/></g>
   <rect y="1080" width="1080" height="840" fill="#6E6A63"/>
   ${Array.from({ length: 60 }, (_, i) => `<rect x="${(i % 10) * 110 + (Math.floor(i / 10) % 2) * 55 - 20}" y="${1100 + Math.floor(i / 10) * 135}" width="96" height="120" rx="14" fill="#7C776F"/>`).join('')}
   ${snow}`,
    `<linearGradient id="skyB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1A33"/><stop offset=".6" stop-color="#22355E"/><stop offset="1" stop-color="#3A4C78"/></linearGradient>`);
}
