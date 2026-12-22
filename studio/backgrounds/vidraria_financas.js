// Backgrounds for 2026-12-22 19:00 O Urso responde #26 Parte 2
// vidrariaSVG: glass and mirror workshop (vidraria) with tall framed mirrors sweeping shines, a glass sheet on an A-frame rack, a cutting table, a hanging lamp swinging and a blinking 'VIDRARIA · ESPELHOS' sign
// financasSVG: tax office waiting room (serviço de finanças) with a red 'SENHA' ticket display ticking numbers, a row of plastic chairs, service counters with glass screens, a wall clock with moving hands and a potted plant swaying
const W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function vidrariaSVG(t = 0) {
  const mirror = (x, y, w, h, ph) => { const s = ((t * 0.35 + ph) % 1.4) - 0.2; return `<g><rect x="${x - 14}" y="${y - 14}" width="${w + 28}" height="${h + 28}" rx="10" fill="#B8893A"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#CFE3EE"/><clipPath id="m${ph * 10 | 0}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#m${ph * 10 | 0})"><polygon points="${x + s * w * 1.6 - 60},${y} ${x + s * w * 1.6},${y} ${x + s * w * 1.6 - 120},${y + h} ${x + s * w * 1.6 - 180},${y + h}" fill="#fff" opacity=".7"/></g></g>`; };
  const lampA = Math.sin(t * 1.4) * 6;
  const on = Math.floor(t * 2) % 2 === 0;
  return W2(`<rect width="1080" height="1920" fill="#E9E1D2"/>
   <rect x="0" y="0" width="1080" height="380" fill="#3E5568"/>
   <rect x="535" y="40" width="520" height="110" rx="18" fill="#0B2343" stroke="${on ? '#4FC3F7' : '#2A6A8C'}" stroke-width="8"/>
   <text x="795" y="112" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="42" fill="${on ? '#BFE9FF' : '#6FA6C4'}" letter-spacing="4">VIDRARIA · ESPELHOS</text>
   ${mirror(60, 420, 240, 560, 0.1)}${mirror(780, 420, 240, 560, 0.7)}${mirror(370, 470, 340, 420, 0.4)}
   <g transform="translate(540 380) rotate(${lampA})"><line x1="0" y1="-380" x2="0" y2="-10" stroke="#222" stroke-width="5"/><path d="M-70 40 L70 40 L40 -10 L-40 -10 Z" fill="#2F7D5B"/><ellipse cx="0" cy="44" rx="60" ry="10" fill="#FFE9A8"/></g>
   <rect x="0" y="1000" width="1080" height="920" fill="#9A8B74"/>
   <g transform="translate(830 1020)"><path d="M-110 300 L0 -40 L110 300" stroke="#6B4A32" stroke-width="16" fill="none"/><rect x="-150" y="-10" width="190" height="290" fill="#BFE0EC" opacity=".75" transform="skewY(-8)"/></g>
   <rect x="60" y="1040" width="520" height="40" fill="#5A4636"/><rect x="80" y="1080" width="24" height="200" fill="#5A4636"/><rect x="536" y="1080" width="24" height="200" fill="#5A4636"/>
   <rect x="120" y="1010" width="380" height="34" fill="#D6EEF7" stroke="#9FC4D3" stroke-width="3"/>
   <line x1="${160 + ((t * 120) % 300)}" y1="1012" x2="${160 + ((t * 120) % 300)}" y2="1042" stroke="#C8202C" stroke-width="4"/>
   <rect x="0" y="1880" width="1080" height="40" fill="#7D6E58"/>`);
}
function financasSVG(t = 0) {
  const n = 40 + Math.floor(t / 2.2) % 60;
  const blink = (t % 2.2) < 0.4;
  let chairs = ''; for (let i = 0; i < 6; i++) chairs += `<g transform="translate(${100 + i * 160} 1080)"><rect x="-55" y="0" width="110" height="80" rx="16" fill="#E8A33D"/><rect x="-55" y="80" width="110" height="22" rx="8" fill="#D08A26"/><rect x="-6" y="100" width="12" height="90" fill="#555"/></g>`;
  let counters = ''; for (let i = 0; i < 3; i++) counters += `<g transform="translate(${80 + i * 330} 560)"><rect x="0" y="0" width="260" height="300" fill="#CFE0EA" opacity=".55" stroke="#8FA8B8" stroke-width="5"/><text x="130" y="-20" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="44" fill="#0B2343">BALCÃO ${i + 1}</text><rect x="-10" y="300" width="280" height="160" fill="#6B7F90"/></g>`;
  const ha = t * 6, ma = t * 40;
  return W2(`<rect width="1080" height="1920" fill="#DCE5EA"/>
   <rect x="0" y="0" width="1080" height="400" fill="#B9CAD4"/>
   <g transform="translate(545 30)"><rect x="0" y="0" width="340" height="160" rx="14" fill="#1A1A1A"/><text x="30" y="70" font-family="Inter,sans-serif" font-weight="800" font-size="30" fill="#E2E2E2">SENHA</text><text x="320" y="135" text-anchor="end" font-family="monospace" font-weight="900" font-size="110" fill="${blink ? '#FFD45C' : '#FF4A3D'}">A${String(n).padStart(3, '0')}</text></g>
   <g transform="translate(970 110)"><circle r="70" fill="#fff" stroke="#0B2343" stroke-width="8"/><line x1="0" y1="0" x2="${Math.sin(ha * Math.PI / 180) * 38}" y2="${-Math.cos(ha * Math.PI / 180) * 38}" stroke="#0B2343" stroke-width="8"/><line x1="0" y1="0" x2="${Math.sin(ma * Math.PI / 180) * 56}" y2="${-Math.cos(ma * Math.PI / 180) * 56}" stroke="#C8202C" stroke-width="5"/></g>
   ${counters}
   <rect x="0" y="1020" width="1080" height="900" fill="#A9B4BA"/>${chairs}
   <g transform="translate(990 1300) rotate(${Math.sin(t * 1.3) * 4})"><path d="M0 0 Q -60 -120 -20 -220 M0 0 Q 40 -140 70 -200 M0 0 Q 0 -160 10 -250" stroke="#3E8E4E" stroke-width="22" fill="none" stroke-linecap="round"/></g>
   <rect x="940" y="1290" width="100" height="110" rx="10" fill="#B65A3A"/>`);
}
