// New backgrounds (2026-12-04 19:00): empregoSVG (employment centre street entrance with a blinking day counter), agenciaSVG (travel agency shop window with Algarve posters)
// Reused for continuity from Parte 1: rossioSVG (rosa_rocha_rossio.js)
const W2 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function empregoSVG(t = 0) {
  const day = 1 + Math.floor((t * 6) % 90);
  let leaves = '';
  for (let i = 0; i < 6; i++) { const p = ((t * 0.12 + i / 6) % 1); leaves += `<ellipse cx="${80 + i * 170 + Math.sin(t * 2 + i) * 40}" cy="${380 + p * 1300}" rx="16" ry="9" fill="#D98A3A" transform="rotate(${t * 90 + i * 40} ${80 + i * 170} ${380 + p * 1300})" opacity="${1 - p * 0.5}"/>`; }
  let q = ''; // queue posts with a swaying rope
  for (let i = 0; i < 4; i++) q += `<rect x="${110 + i * 260}" y="1320" width="18" height="150" fill="#B8BEC6"/><circle cx="${119 + i * 260}" cy="1316" r="16" fill="#D6DBE0"/>`;
  const sag = 40 + Math.sin(t * 2) * 8;
  let rope = ''; for (let i = 0; i < 3; i++) rope += `<path d="M${119 + i * 260} 1330 Q ${249 + i * 260} ${1330 + sag} ${379 + i * 260} 1330" stroke="#C8202C" stroke-width="12" fill="none"/>`;
  return W2(`<rect width="1080" height="1920" fill="url(#esky)"/>
   <rect x="0" y="380" width="1080" height="1000" fill="#E9E4DA"/>
   <rect x="0" y="380" width="1080" height="40" fill="#C9C1B3"/>
   ${[0,1,2,3].map(i=>`<rect x="${60 + i * 260}" y="460" width="180" height="150" fill="${(Math.floor(t*0.7)+i)%3===0?'#FFE9A8':'#8FB3CF'}" stroke="#fff" stroke-width="10"/>`).join('')}
   <rect x="120" y="680" width="840" height="110" rx="12" fill="#0B4F8A"/>
   <text x="540" y="758" font-family="Inter,sans-serif" font-weight="900" font-size="66" fill="#fff" text-anchor="middle" letter-spacing="4">CENTRO DE EMPREGO</text>
   <rect x="300" y="830" width="480" height="550" fill="#9CC3DA" stroke="#5A6B80" stroke-width="14"/>
   <line x1="540" y1="830" x2="540" y2="1380" stroke="#5A6B80" stroke-width="10"/>
   <rect x="${330 + Math.sin(t*0.8)*30}" y="860" width="180" height="500" fill="#fff" opacity=".18"/>
   <rect x="800" y="880" width="220" height="170" rx="14" fill="#14181F"/>
   <text x="910" y="935" font-family="Inter,sans-serif" font-weight="800" font-size="32" fill="#FF8A3D" text-anchor="middle">DIA</text>
   <text x="910" y="1020" font-family="monospace" font-weight="900" font-size="80" fill="${(t*2)%1<0.5?'#FF5A3D':'#FFB03D'}" text-anchor="middle">${String(day).padStart(2,'0')}/90</text>
   <rect x="60" y="900" width="200" height="300" rx="10" fill="#F5E9C8" stroke="#B49A5A" stroke-width="6"/>
   <rect x="85" y="930" width="150" height="20" fill="#C8202C"/><rect x="85" y="970" width="120" height="12" fill="#9C8A6A"/><rect x="85" y="995" width="140" height="12" fill="#9C8A6A"/><rect x="85" y="1020" width="100" height="12" fill="#9C8A6A"/>
   <rect x="0" y="1380" width="1080" height="540" fill="#D8D2C6"/>
   ${Array.from({length:14},(_,i)=>`<path d="M${i*80} 1440 q 40 -18 80 0" stroke="#3B3B3B" stroke-width="8" fill="none"/>`).join('')}
   ${Array.from({length:14},(_,i)=>`<path d="M${i*80+40} 1560 q 40 -18 80 0" stroke="#3B3B3B" stroke-width="8" fill="none"/>`).join('')}
   ${q}${rope}${leaves}`,
   `<linearGradient id="esky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9DC4E8"/><stop offset="1" stop-color="#E6F0F7"/></linearGradient>`);
}
function agenciaSVG(t = 0) {
  const sunY = 760 + Math.sin(t * 1.2) * 10;
  const blink = (t * 1.5) % 1 < 0.6;
  const poster = (x, y, w, h, sky, txt, rot) => `<g transform="rotate(${rot + Math.sin(t*1.5+x)*0.8} ${x + w/2} ${y})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sky}" stroke="#fff" stroke-width="10"/><rect x="${x+5}" y="${y + h*0.62}" width="${w-10}" height="${h*0.38-5}" fill="#F2D48F"/><path d="M${x+5} ${y+h*0.62} q ${w/4} -20 ${w/2} 0 t ${w/2-10} 0" fill="#3E9BC9"/><circle cx="${x + w*0.72}" cy="${y + h*0.3}" r="${w*0.12}" fill="#FFD45C"/><text x="${x + w/2}" y="${y + h*0.18}" font-family="Inter,sans-serif" font-weight="900" font-size="${w*0.13}" fill="#fff" text-anchor="middle">${txt}</text></g>`;
  let palms = '';
  for (let i = 0; i < 2; i++) { const x = i ? 1000 : 80, sw = Math.sin(t * 1.4 + i) * 6; palms += `<g transform="translate(${x} 1380)"><path d="M0 0 q 10 -260 -6 -520" stroke="#7A5A3A" stroke-width="26" fill="none"/><g transform="translate(-6 -520) rotate(${sw})">${[0,60,120,180,240,300].map(a=>`<ellipse rx="110" ry="22" fill="#3E8A4A" transform="rotate(${a}) translate(80 0)"/>`).join('')}</g></g>`; }
  return W2(`<rect width="1080" height="1920" fill="#F4E3C3"/>
   <rect x="0" y="380" width="1080" height="60" fill="#0B6E8A"/>
   ${Array.from({length:9},(_,i)=>`<path d="M${i*120} 440 h120 v40 q -60 30 -120 0 Z" fill="${i%2?'#fff':'#0B6E8A'}"/>`).join('')}
   <rect x="180" y="500" width="720" height="110" rx="14" fill="#fff"/>
   <text x="540" y="578" font-family="Lora,serif" font-weight="700" font-size="64" fill="#0B6E8A" text-anchor="middle">Agência de Viagens</text>
   <rect x="60" y="650" width="960" height="730" fill="#BFE0EE" stroke="#7A5A3A" stroke-width="18"/>
   <circle cx="540" cy="${sunY}" r="70" fill="#FFE08A" opacity=".5"/>
   ${poster(110, 700, 260, 360, '#5FB6E0', 'ALGARVE', -3)}
   ${poster(410, 690, 260, 360, '#F08A5D', 'VERÃO', 2)}
   ${poster(710, 700, 260, 360, '#4FC1B0', 'SOL', -2)}
   <rect x="300" y="1110" width="480" height="110" rx="18" fill="${blink ? '#C8202C' : '#9C1820'}"/>
   <text x="540" y="1185" font-family="Inter,sans-serif" font-weight="900" font-size="58" fill="#fff" text-anchor="middle">PROMOÇÃO -30%</text>
   <rect x="0" y="1380" width="1080" height="540" fill="#E8DCC4"/>
   ${Array.from({length:14},(_,i)=>`<path d="M${i*80} 1450 q 40 -18 80 0" stroke="#6B5A44" stroke-width="7" fill="none"/>`).join('')}
   ${palms}`);
}
