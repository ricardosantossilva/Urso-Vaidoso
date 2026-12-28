// New backgrounds (28 Dec 2026 19:00): diretorSVG (hotel manager's office with a 'DESCANSO OU +50%?' decision board), copaSVG (hotel staff break room at dawn on 1 January with a sofa, a vending machine and a 07:00 clock)
const W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function diretorSVG(t = 0) {
  let panels = ''; for (let i = 0; i < 9; i++) panels += `<rect x="${i * 120 + 8}" y="380" width="104" height="720" rx="6" fill="#6E4024" stroke="#5A321B" stroke-width="6"/>`;
  const sw = Math.sin(t * 1.6) * 8;
  let snow = ''; for (let i = 0; i < 14; i++) { const x = 80 + (i * 37) % 300, y = 430 + ((t * 40 + i * 47) % 260); snow += `<circle cx="${x}" cy="${y}" r="4" fill="#fff" opacity=".8"/>`; }
  const blink = (Math.floor(t * 2) % 2) ? '#C8202C' : '#7A1018';
  return W2(`<rect width="1080" height="1920" fill="#4A2A18"/>${panels}
   <rect x="0" y="0" width="1080" height="380" fill="#3A2012"/>
   <rect x="60" y="410" width="340" height="300" fill="#0D1B3A" stroke="#C9A44C" stroke-width="14"/>${snow}<rect x="223" y="410" width="12" height="300" fill="#C9A44C"/>
   <g transform="translate(620 420)"><rect width="400" height="300" rx="12" fill="#F7F2E6" stroke="#C9A44C" stroke-width="10"/><text x="200" y="62" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#0B2343">1 JAN · TURNO</text>
     <rect x="30" y="100" width="160" height="150" rx="14" fill="#2FA36B"/><text x="110" y="168" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="#fff">DESCANSO</text><text x="110" y="210" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="#fff">½ HORAS</text>
     <rect x="210" y="100" width="160" height="150" rx="14" fill="${blink}"/><text x="290" y="190" text-anchor="middle" font-family="Inter" font-weight="900" font-size="54" fill="#fff">+50%</text></g>
   <g transform="translate(540 0)"><line x1="0" y1="0" x2="${sw}" y2="900" stroke="#222" stroke-width="5"/><path d="M${sw - 70} 900 L${sw + 70} 900 L${sw + 40} 850 L${sw - 40} 850 Z" fill="#1F6B4A"/><ellipse cx="${sw}" cy="905" rx="70" ry="10" fill="#FFF3B0" opacity="${0.6 + 0.3 * Math.sin(t * 5)}"/></g>
   <rect y="1100" width="1080" height="820" fill="#2E1A0E"/>
   <g transform="translate(0 1150)"><rect x="0" y="0" width="1080" height="70" fill="#7A4A2A"/><rect x="0" y="70" width="1080" height="20" fill="#5A321B"/>
     <rect x="780" y="-60" width="200" height="60" rx="6" fill="#0B2343"/><text x="880" y="-20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#FFD45C">DIREÇÃO</text>
     <rect x="80" y="-40" width="180" height="40" rx="4" fill="#F7F2E6"/><rect x="100" y="-70" width="140" height="34" rx="4" fill="#E9DFC9"/></g>
   <rect y="1240" width="1080" height="680" fill="#3A2418"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 140}" y="1240" width="70" height="680" fill="#432A1C"/>`).join('')}`);
}
function copaSVG(t = 0) {
  const sun = 600 - Math.min(80, t * 0.5);
  let vend = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) vend += `<rect x="${30 + c * 70}" y="${60 + r * 90}" width="56" height="70" rx="6" fill="${['#E2365B', '#FFD45C', '#7FD1E8', '#2FA36B'][(r + c) % 4]}"/>`;
  const glow = 0.5 + 0.3 * Math.sin(t * 3);
  const mh = (t * 6) % 360;
  let steam = ''; for (let i = 0; i < 3; i++) { const p = (t * 0.6 + i / 3) % 1; steam += `<path d="M${880 + i * 14} ${1080 - p * 120} q 10 -20 0 -40" stroke="#fff" stroke-width="5" fill="none" opacity="${1 - p}"/>`; }
  return W2(`<rect width="1080" height="1920" fill="#CFE0DA"/>
   <rect x="0" y="0" width="1080" height="380" fill="#B7CEC6"/>
   <rect x="380" y="420" width="420" height="330" rx="8" fill="url(#dawn)" stroke="#F7F2E6" stroke-width="16"/><circle cx="590" cy="${sun + 120}" r="60" fill="#FFD45C" opacity=".95"/>
   <path d="M388 700 L450 640 L520 680 L600 620 L680 670 L792 630 L792 742 L388 742 Z" fill="#3B4A6B"/><rect x="584" y="420" width="12" height="330" fill="#F7F2E6"/>
   <g transform="translate(160 560)"><circle r="70" fill="#FBF5EA" stroke="#0B2343" stroke-width="10"/><line x1="0" y1="0" x2="0" y2="-50" stroke="#0B2343" stroke-width="8" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="38" stroke="#0B2343" stroke-width="6" stroke-linecap="round" transform="rotate(${mh})"/><text y="105" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#0B2343">07:00</text></g>
   <g transform="translate(830 420)"><rect width="220" height="560" rx="14" fill="#1B2430"/><rect x="16" y="40" width="188" height="400" rx="8" fill="#DDEBF7" opacity="${glow + 0.2}"/>${vend}<rect x="40" y="470" width="140" height="50" rx="8" fill="#000"/></g>
   <rect y="1000" width="1080" height="920" fill="#9C8B78"/>${Array.from({ length: 10 }, (_, i) => `<line x1="${i * 120}" y1="1000" x2="${i * 120 - 200}" y2="1920" stroke="#8A7A68" stroke-width="6"/>`).join('')}
   <g transform="translate(60 820)"><rect width="460" height="160" rx="30" fill="#7A2E3A"/><rect x="0" y="120" width="460" height="100" rx="20" fill="#5E1F2A"/><rect x="-20" y="60" width="60" height="160" rx="20" fill="#5E1F2A"/><rect x="420" y="60" width="60" height="160" rx="20" fill="#5E1F2A"/></g>
   <g transform="translate(850 1080)"><rect x="-90" y="0" width="200" height="20" fill="#E9DFC9"/><rect x="0" y="-40" width="50" height="40" rx="6" fill="#fff"/>${steam}</g>`,
   `<linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A8BC9"/><stop offset=".6" stop-color="#F6B38A"/><stop offset="1" stop-color="#FCE1B4"/></linearGradient>`);
}
