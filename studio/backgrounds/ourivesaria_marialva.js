// New backgrounds (2026-12-05 19:00, O Urso responde #16 Parte 2): ourivesariaSVG (Porto-style old jewellery shop (ourivesaria) at night with a glass counter, a rotating ring display with a sparkling diamond, gold chains swaying, a wall clock and a red velvet curtain), marialvaSVG (Marialva-style medieval hilltop village ruins at sunset with a granite castle keep, a stone pillory, almond trees, drifting clouds and the first stars)
const W3 = (inner, defs = '') => `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
function ourivesariaSVG(t = 0) {
  const defs = `<linearGradient id="ow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B1E2A"/><stop offset="1" stop-color="#5A2C38"/></linearGradient>
  <linearGradient id="og" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE8F2" stop-opacity=".55"/><stop offset="1" stop-color="#8FB8C8" stop-opacity=".35"/></linearGradient>
  <radialGradient id="ol" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".7"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>`;
  let s = `<rect width="1080" height="1920" fill="url(#ow)"/>`;
  // wallpaper stripes
  for (let i = 0; i < 12; i++) s += `<rect x="${i * 90}" y="0" width="45" height="1250" fill="#4A2532" opacity=".6"/>`;
  // curtains
  const cw = Math.sin(t * 1.3) * 8;
  s += `<path d="M0 380 Q ${90 + cw} 800 60 1250 L0 1250 Z" fill="#9E1B32"/><path d="M1080 380 Q ${990 - cw} 800 1020 1250 L1080 1250 Z" fill="#9E1B32"/>`;
  s += `<rect x="0" y="370" width="1080" height="40" fill="#C9A13B"/>`;
  // wall clock
  const a = t * 30, b = t * 2.5;
  s += `<g transform="translate(540 520)"><circle r="78" fill="#F6EBD3" stroke="#C9A13B" stroke-width="12"/><line x1="0" y1="0" x2="${Math.sin(b) * 40}" y2="${-Math.cos(b) * 40}" stroke="#222" stroke-width="8" stroke-linecap="round"/><line x1="0" y1="0" x2="${Math.sin(a * Math.PI / 180) * 60}" y2="${-Math.cos(a * Math.PI / 180) * 60}" stroke="#222" stroke-width="4" stroke-linecap="round"/><circle r="7" fill="#C9A13B"/></g>`;
  s += ``;
  // swaying gold chains on hooks
  for (let i = 0; i < 4; i++) {
    const x = 190 + i * 230 + (i > 1 ? 40 : -40), sw = Math.sin(t * 1.8 + i) * 6;
    s += `<g transform="translate(${x} 760) rotate(${sw})"><circle r="8" fill="#C9A13B"/><path d="M0 0 Q -40 120 0 200 Q 40 120 0 0" fill="none" stroke="#F2C94C" stroke-width="7" stroke-dasharray="10 5"/><circle cx="0" cy="210" r="16" fill="#F2C94C"/></g>`;
  }
  // glass counter
  s += `<rect x="40" y="1250" width="1000" height="670" fill="#2A1A14"/><rect x="60" y="1250" width="960" height="240" fill="url(#og)" stroke="#C9A13B" stroke-width="8"/>`;
  s += `<text x="540" y="1620" font-family="Lora,serif" font-weight="700" font-size="60" fill="#E8C766" text-anchor="middle" letter-spacing="10">OURIVESARIA</text>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${110 + i * 150}" y="1400" width="100" height="40" rx="8" fill="#1B1B3A"/><circle cx="${160 + i * 150}" cy="1395" r="16" fill="none" stroke="#F2C94C" stroke-width="6"/>`;
  // rotating ring display (between characters, top of counter area kept clear)
  const sc = Math.cos(t * 2.2);
  s += `<circle cx="540" cy="1000" r="150" fill="url(#ol)"/>`;
  s += `<g transform="translate(540 1000)"><rect x="-60" y="40" width="120" height="70" rx="12" fill="#9E1B32"/><g transform="scale(${0.35 + 0.65 * Math.abs(sc)} 1)"><circle r="44" fill="none" stroke="#F2C94C" stroke-width="14"/></g><path d="M -18 -50 L 0 -78 L 18 -50 L 0 -38 Z" fill="#DFF6FF" stroke="#9FD8EE" stroke-width="3"/></g>`;
  // sparkles
  for (let i = 0; i < 6; i++) { const ph = (t * 1.5 + i / 6) % 1, ang = i * 1.05; const r = 70 + ph * 60; s += `<path d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" fill="#FFF6C8" opacity="${1 - ph}" transform="translate(${540 + Math.cos(ang) * r} ${940 + Math.sin(ang) * r * .6}) scale(${1 - ph * .5})"/>`; }
  return W3(s, defs);
}
function marialvaSVG(t = 0) {
  const defs = `<linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2C2F6B"/><stop offset=".45" stop-color="#C85A6A"/><stop offset=".75" stop-color="#F6A85A"/><stop offset="1" stop-color="#F9D58A"/></linearGradient>`;
  let s = `<rect width="1080" height="1920" fill="url(#ms)"/>`;
  for (let i = 0; i < 14; i++) { const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i * 1.7)); s += `<circle cx="${(i * 197) % 1060 + 10}" cy="${40 + (i * 73) % 160}" r="${2 + i % 3}" fill="#fff" opacity="${tw}"/>`; }
  s += `<circle cx="300" cy="820" r="90" fill="#FFE2A0" opacity=".9"/>`;
  for (let i = 0; i < 3; i++) { const x = ((t * 20 + i * 400) % 1400) - 200; s += `<ellipse cx="${x}" cy="${480 + i * 90}" rx="150" ry="26" fill="#F7C6B0" opacity=".5"/>`; }
  // far hills
  s += `<path d="M0 1000 Q 250 900 520 960 T 1080 930 L1080 1920 L0 1920 Z" fill="#7A5A6E"/>`;
  // hill with ruins
  s += `<path d="M0 1120 Q 300 980 640 1000 Q 900 1010 1080 1080 L1080 1920 L0 1920 Z" fill="#6E6A4A"/>`;
  // castle walls and keep
  s += `<g fill="#A89E8A" stroke="#7D7462" stroke-width="4"><rect x="560" y="820" width="140" height="200"/><rect x="380" y="930" width="460" height="90"/>`;
  for (let i = 0; i < 12; i++) s += `<rect x="${380 + i * 40}" y="910" width="24" height="24"/>`;
  for (let i = 0; i < 5; i++) s += `<rect x="${560 + i * 30}" y="800" width="20" height="24"/>`;
  s += `</g><rect x="618" y="880" width="24" height="44" rx="12" fill="#3D3A30"/>`;
  // waving flag
  const f = Math.sin(t * 4) * 10;
  s += `<line x1="630" y1="800" x2="630" y2="720" stroke="#3D3A30" stroke-width="6"/><path d="M630 722 Q ${665} ${730 + f} 700 ${722 + f * .4} L 700 ${757 + f * .4} Q 665 ${765 + f} 630 757 Z" fill="#2E7D3A"/><path d="M630 722 L 655 ${724 + f*.3} L 655 ${759 + f*.3} L630 757 Z" fill="#C8202C"/>`;
  // pillory
  s += `<g transform="translate(860 1140)"><rect x="-14" y="-160" width="28" height="160" fill="#B9B0A0"/><rect x="-30" y="-180" width="60" height="24" fill="#B9B0A0"/><rect x="-46" y="0" width="92" height="24" fill="#A39A88"/></g>`;
  // almond trees with drifting blossoms
  for (let i = 0; i < 3; i++) { const x = 120 + i * 360, sw = Math.sin(t * 1.5 + i) * 4;
    s += `<g transform="translate(${x} 1260) rotate(${sw})"><rect x="-8" y="0" width="16" height="120" fill="#5B3A29"/><circle cx="0" cy="-20" r="70" fill="#F4C9D6"/><circle cx="-50" cy="10" r="46" fill="#F7DDE5"/><circle cx="48" cy="6" r="50" fill="#EFB8C8"/></g>`; }
  for (let i = 0; i < 10; i++) { const ph = (t * .25 + i / 10) % 1; s += `<circle cx="${(i * 113 + ph * 300) % 1080}" cy="${1150 + ph * 500}" r="6" fill="#FADCE6" opacity="${1 - ph}"/>`; }
  // stone path
  s += `<path d="M420 1920 Q 520 1500 600 1180 L 660 1180 Q 640 1500 700 1920 Z" fill="#B9AE92" opacity=".8"/>`;
  return W3(s, defs);
}
