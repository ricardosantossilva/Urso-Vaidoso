// New backgrounds: pastelariaSVG (Lisbon pastry shop counter with a glass display of croissants and pastéis de nata, a steaming espresso machine and a blinking 'PASTELARIA' sign), reciboSVG (home desk at night with a laptop showing a payslip 'RECIBO DE VENCIMENTO' with a blinking red 'IRS + SS' line, a desk lamp and a window with rain)
function pastelariaSVG(t = 0) {
  const on = (t % 1.4) < 1 ? 1 : 0.4;
  let steam = ''; for (let i = 0; i < 3; i++) { const p = ((t * 0.6 + i / 3) % 1); steam += `<path d="M${820 + i * 30} ${760 - p * 160} q 14 -20 0 -40" stroke="#fff" stroke-width="8" fill="none" opacity="${0.7 * (1 - p)}"/>`; }
  const pastry = (x, y, k) => k % 2 ? `<g transform="translate(${x} ${y})"><path d="M-50 10 Q 0 -45 50 10 Q 0 25 -50 10Z" fill="#D9963B"/><path d="M-30 0 Q 0 -25 30 0" stroke="#B0702A" stroke-width="5" fill="none"/></g>` : `<g transform="translate(${x} ${y})"><ellipse rx="40" ry="16" fill="#C98A3A"/><ellipse rx="30" ry="11" fill="#F2C94C"/><circle cx="-8" cy="-2" r="5" fill="#7A4A1A"/><circle cx="10" cy="3" r="4" fill="#7A4A1A"/></g>`;
  return W(`<rect width="1080" height="1920" fill="#F4E9D8"/>
  ${Array.from({ length: 12 }, (_, i) => `<rect x="${(i % 6) * 180}" y="${Math.floor(i / 6) * 180 + 480}" width="176" height="176" fill="${i % 2 ? '#2F6DB5' : '#F8F8F8'}" opacity=".35"/>`).join('')}
  <rect x="140" y="400" width="800" height="70" rx="14" fill="#0B2343"/><text x="540" y="450" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="46" fill="#FFD45C" opacity="${on}">PASTELARIA</text>
  <rect x="700" y="770" width="240" height="190" rx="18" fill="#9AA4AE"/><rect x="725" y="800" width="190" height="60" rx="8" fill="#5A636C"/><rect x="800" y="900" width="40" height="30" fill="#333"/>${steam}
  <rect x="0" y="980" width="1080" height="940" fill="#B5835A"/><rect x="0" y="980" width="1080" height="30" fill="#8A5A36"/>
  <rect x="60" y="1030" width="960" height="360" rx="20" fill="#DDEFF5" opacity=".85"/><rect x="60" y="1200" width="960" height="12" fill="#A8C4CC"/>
  ${[0, 1, 2, 3, 4, 5, 6].map(i => pastry(140 + i * 130, 1170 + Math.sin(t * 2 + i) * 2, i)).join('')}
  ${[0, 1, 2, 3, 4, 5, 6].map(i => pastry(140 + i * 130, 1330, i + 1)).join('')}
  <rect x="60" y="1030" width="960" height="40" fill="#fff" opacity=".35"/>`);
}
function reciboSVG(t = 0) {
  let rain = ''; for (let i = 0; i < 14; i++) { const y = ((t * 500 + i * 97) % 380) + 450; rain += `<line x1="${80 + i * 21}" y1="${y}" x2="${74 + i * 21}" y2="${y + 24}" stroke="#9FB6D6" stroke-width="3" opacity=".7"/>`; }
  const blink = (t % 1.2) < 0.8 ? 1 : 0.25;
  return W(`<rect width="1080" height="1920" fill="#2B3246"/>
  <rect x="60" y="440" width="320" height="420" fill="#16203A"/>${rain}<rect x="60" y="440" width="320" height="420" fill="none" stroke="#C9B48A" stroke-width="12"/><line x1="220" y1="440" x2="220" y2="860" stroke="#C9B48A" stroke-width="8"/>
  <circle cx="300" cy="520" r="26" fill="#F2E6B8" opacity=".8"/>
  <g transform="translate(900 470) rotate(${Math.sin(t * 1.2) * 2})"><line x1="0" y1="-60" x2="0" y2="80" stroke="#444" stroke-width="10"/><path d="M-80 80 L80 80 L50 150 L-50 150Z" fill="#2B7A78"/><ellipse cx="0" cy="150" rx="55" ry="12" fill="#FFF2B0"/><path d="M-55 150 L-220 700 L220 700 L55 150Z" fill="#FFF2B0" opacity=".12"/></g>
  <rect x="420" y="540" width="460" height="300" rx="16" fill="#1B2430"/><rect x="440" y="560" width="420" height="250" rx="6" fill="#F8F8F8"/>
  <text x="650" y="600" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="26" fill="#0B2343">RECIBO DE VENCIMENTO</text>
  ${[0, 1, 2].map(i => `<rect x="465" y="${625 + i * 36}" width="${230 - i * 30}" height="14" rx="6" fill="#B8C4D2"/><rect x="760" y="${625 + i * 36}" width="70" height="14" rx="6" fill="#B8C4D2"/>`).join('')}
  <text x="465" y="780" font-family="Inter,sans-serif" font-weight="900" font-size="28" fill="#C8202C" opacity="${blink}">IRS + SS ▲</text>
  <rect x="380" y="840" width="540" height="24" rx="8" fill="#555"/>
  <rect x="0" y="960" width="1080" height="960" fill="#6B4A32"/><rect x="0" y="960" width="1080" height="24" fill="#8A6244"/>`);
}
