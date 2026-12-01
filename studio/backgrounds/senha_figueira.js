// New backgrounds (1 Dec 2026 19:00, pensions update Parte 2):
// senhaSVG: public service waiting room with a blinking ticket display, rows of plastic chairs, a wall clock and a swaying plant
// figueiraSVG: Figueira da Foz-style wide beach at sunset with a long boardwalk, rolling waves, a fort and flying kites
const W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function senhaSVG(t = 0) {
  const n = 40 + Math.floor(t / 2.5) % 9;
  const blink = (t % 2.5) < 0.5 && Math.sin(t * 20) > 0 ? '#FFE27A' : '#FF5A4A';
  const ang = t * 30;
  let chairs = '';
  for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) {
    const x = 60 + c * 170, y = 1180 + r * 260;
    chairs += `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="140" height="110" rx="20" fill="${['#E0533D', '#F0A23B', '#3C8DBC'][(c + r) % 3]}"/><rect x="0" y="100" width="140" height="40" rx="14" fill="${['#C14532', '#D48A2E', '#2F749C'][(c + r) % 3]}"/><rect x="62" y="140" width="16" height="80" fill="#666"/></g>`;
  }
  const sway = Math.sin(t * 1.6) * 4;
  return W2(`<rect width="1080" height="1920" fill="#DCE6EA"/>
   <rect y="1080" width="1080" height="840" fill="#BFC7C2"/>
   ${[0,1,2,3,4,5,6,7].map(i => `<line x1="${i * 160}" y1="1080" x2="${i * 160 - 200}" y2="1920" stroke="#AEB6B1" stroke-width="4"/>`).join('')}
   <rect x="0" y="1060" width="1080" height="24" fill="#8C9A96"/>
   <rect x="250" y="420" width="580" height="200" rx="20" fill="#1A1E24" stroke="#555" stroke-width="10"/>
   <text x="540" y="490" font-family="Inter" font-weight="800" font-size="40" fill="#9AA" text-anchor="middle">SENHA · BALCÃO 3</text>
   <text x="540" y="585" font-family="Inter" font-weight="900" font-size="92" fill="${blink}" text-anchor="middle">A0${n}</text>
   <g transform="translate(940 720)"><circle r="80" fill="#fff" stroke="#333" stroke-width="10"/><line x1="0" y1="0" x2="0" y2="-55" stroke="#333" stroke-width="8" transform="rotate(${ang / 12})"/><line x1="0" y1="0" x2="0" y2="-68" stroke="#C8202C" stroke-width="4" transform="rotate(${ang * 6})"/></g>
   <rect x="60" y="680" width="300" height="200" rx="10" fill="#fff" stroke="#9AA" stroke-width="6"/>
   <text x="210" y="760" font-family="Inter" font-weight="900" font-size="44" fill="#0B2343" text-anchor="middle">PENSÕES</text>
   <text x="210" y="820" font-family="Inter" font-weight="700" font-size="30" fill="#5A6B80" text-anchor="middle">Atendimento</text>
   ${chairs}
   <g transform="translate(1010 1080) rotate(${sway})"><rect x="-40" y="-90" width="80" height="90" rx="10" fill="#B65A3A"/><path d="M0 -90 C -60 -200 -90 -260 -40 -330 M0 -90 C 20 -220 60 -260 50 -340 M0 -90 C -10 -200 0 -280 -5 -360" stroke="#4E8A3A" stroke-width="22" fill="none" stroke-linecap="round"/></g>`);
}
function figueiraSVG(t = 0) {
  const sun = 760 + Math.sin(t * 0.4) * 10;
  let waves = '';
  for (let i = 0; i < 4; i++) {
    const y = 900 + i * 55, o = (t * 60 + i * 90) % 200;
    waves += `<path d="M${-200 + o} ${y} ${Array.from({ length: 9 }, (_, k) => `q 50 -22 100 0 q 50 22 100 0`).join(' ')}" fill="none" stroke="#fff" stroke-width="${8 - i}" opacity="${0.7 - i * 0.12}"/>`;
  }
  const kite = (x, y, c, p) => `<g transform="translate(${x + Math.sin(t * 1.3 + p) * 30} ${y + Math.cos(t * 1.1 + p) * 20}) rotate(${Math.sin(t * 2 + p) * 12})"><path d="M0 -60 L40 0 L0 70 L-40 0 Z" fill="${c}"/><path d="M0 70 q 20 40 -10 80 q -20 40 10 80" stroke="#333" stroke-width="3" fill="none"/></g>`;
  return W2(`<rect width="1080" height="1920" fill="url(#sky)"/>
   <circle cx="760" cy="${sun}" r="110" fill="#FFD27A"/>
   <rect y="860" width="1080" height="260" fill="#3F7FA6"/>
   ${waves}
   <path d="M0 860 L80 780 L200 790 L240 860 Z" fill="#8A7A62"/><rect x="100" y="740" width="70" height="50" fill="#C9B890"/><rect x="100" y="730" width="14" height="14" fill="#C9B890"/><rect x="128" y="730" width="14" height="14" fill="#C9B890"/><rect x="156" y="730" width="14" height="14" fill="#C9B890"/>
   <rect y="1100" width="1080" height="820" fill="#F0D9A6"/>
   <path d="M-100 1500 L1180 1380 L1180 1440 L-100 1570 Z" fill="#A9774A"/>
   ${Array.from({ length: 14 }, (_, k) => `<line x1="${-100 + k * 100}" y1="${1500 - k * 9.4}" x2="${-100 + k * 100}" y2="${1570 - k * 10}" stroke="#7E5432" stroke-width="5"/>`).join('')}
   ${kite(200, 560, '#E2365B', 0)}${kite(900, 500, '#2F9C8F', 2)}${kite(560, 420, '#F2C318', 4)}`,
   `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F49A6B"/><stop offset=".45" stop-color="#F7C38A"/><stop offset=".46" stop-color="#3F7FA6"/></linearGradient>`);
}
