// Rendering: beds are the hero; HUD shows calendar, inventory, orders.
import { CROPS, SEASONS, SEASON_DAYS, COLS, ROWS, TOOLS } from './config.js';
import { seasonOf, seasonDay } from './state.js';

export const bedXY = i => { const r = Math.floor(i / COLS), c = i % COLS;
  return { x: 300 + c * 112 + r * 14, y: 318 + r * 92, w: 98, h: 74 }; };

function rr(x, a, b, w, h, r, fill) { x.beginPath(); x.roundRect(a, b, w, h, r);
  if (fill) { x.fillStyle = fill; x.fill(); } }
function txt(x, s, a, b, size = 16, col = '#fff8e7', bold = 0, align = 'left') {
  x.fillStyle = col; x.font = `${bold ? 800 : 600} ${size}px system-ui,sans-serif`;
  x.textAlign = align; x.fillText(s, a, b); }

function cropPlant(x, cx, cy, crop, stage, s) {
  const c = CROPS[crop];
  x.strokeStyle = c.leaf; x.lineWidth = 4 * s; x.lineCap = 'round';
  const h = [14, 30, 46, 54][stage] * s;
  x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + 3 * s, cy - h / 2, cx, cy - h); x.stroke();
  for (let k = 0; k < 2 + stage; k++) { const a = -2.4 + k * 1.15, ly = cy - h * (0.35 + k * 0.16);
    x.fillStyle = c.leaf; x.beginPath();
    x.ellipse(cx + Math.cos(a) * 13 * s, ly, 13 * s, 6 * s, a, 0, 7); x.fill(); }
  if (stage >= 2) { x.fillStyle = stage === 2 ? '#ffd9ec' : c.color;
    const n = stage === 2 ? 3 : 4;
    for (let k = 0; k < n; k++) { const a = k / n * 6.28;
      x.beginPath(); x.arc(cx + Math.cos(a) * 12 * s, cy - h + Math.sin(a) * 8 * s,
        (stage === 2 ? 6 : 9) * s, 0, 7); x.fill(); } }
  if (stage === 3) { x.fillStyle = '#fff3b0'; x.beginPath();
    x.arc(cx - 3 * s, cy - h - 4 * s, 3.4 * s, 0, 7); x.fill(); }
}

function gardener(x, gx, gy, t, splash) {
  // The gardener, watering can in hand, pouring over the front bed.
  x.fillStyle = '#00000030'; x.beginPath(); x.ellipse(gx, gy + 92, 52, 12, 0, 0, 7); x.fill();
  x.fillStyle = '#31556e'; rr(x, gx - 20, gy + 34, 17, 58, 7, '#31556e'); rr(x, gx + 5, gy + 34, 17, 58, 7, '#28465c');
  x.fillStyle = '#5b3a24'; rr(x, gx - 24, gy + 86, 24, 10, 4, '#5b3a24'); rr(x, gx + 3, gy + 86, 24, 10, 4, '#5b3a24');
  rr(x, gx - 27, gy - 34, 56, 76, 16, '#c95f38');               // rust-red coat
  rr(x, gx - 27, gy + 8, 56, 10, 4, '#8a3d22');
  x.fillStyle = '#f2c49b'; x.beginPath(); x.arc(gx, gy - 56, 23, 0, 7); x.fill(); // face
  x.fillStyle = '#3a2a1c'; x.beginPath(); x.arc(gx - 8, gy - 58, 3, 0, 7); x.arc(gx + 9, gy - 58, 3, 0, 7); x.fill();
  x.strokeStyle = '#3a2a1c'; x.lineWidth = 3; x.beginPath(); x.arc(gx, gy - 50, 9, 0.3, 2.8); x.stroke();
  x.fillStyle = '#e8b64c'; x.beginPath(); x.ellipse(gx, gy - 76, 38, 10, 0, 0, 7); x.fill(); // straw hat
  rr(x, gx - 20, gy - 98, 40, 26, 10, '#f0c35e');
  x.strokeStyle = '#c95f38'; x.lineWidth = 15; x.lineCap = 'round';
  x.beginPath(); x.moveTo(gx + 24, gy - 20); x.lineTo(gx + 62, gy + 16); x.stroke(); // arm to can
  x.beginPath(); x.moveTo(gx - 24, gy - 20); x.lineTo(gx - 44, gy + 26); x.stroke();
  const cx = gx + 82, cy = gy + 26;                              // watering can in hand
  rr(x, cx - 26, cy - 20, 52, 42, 9, '#3f8f9e');
  x.strokeStyle = '#2f6f7c'; x.lineWidth = 7;
  x.beginPath(); x.moveTo(cx + 22, cy + 8); x.lineTo(cx + 58, cy - 16); x.stroke();
  x.fillStyle = '#2f6f7c'; x.beginPath(); x.ellipse(cx + 62, cy - 18, 11, 7, -0.6, 0, 7); x.fill();
  x.beginPath(); x.arc(cx - 4, cy - 24, 17, 3.4, 6.1); x.stroke();
  x.fillStyle = '#7fd4f2';                                       // pouring droplets
  for (let k = 0; k < 26; k++) { const p = ((t * 0.9 + k / 26) % 1);
    x.globalAlpha = 0.9 - p * 0.5;
    x.beginPath(); x.arc(cx + 66 + p * 34 + Math.sin(k * 7) * 7, cy - 12 + p * p * 92, 3.2, 0, 7); x.fill(); }
  x.globalAlpha = 1;
}

export function draw(x, g) {
  const season = seasonOf(g), W = 1280, H = 800;
  const skies = [['#aee3f5','#eaf9e2'],['#8fd8f7','#fff3c4'],['#f7c98b','#ffe9c9'],['#c7d8ea','#f4f8fb']][season];
  const grad = x.createLinearGradient(0, 0, 0, H); grad.addColorStop(0, skies[0]); grad.addColorStop(0.55, skies[1]);
  x.fillStyle = grad; x.fillRect(0, 0, W, H);
  x.fillStyle = '#ffd94d'; x.beginPath(); x.arc(1150, 92, 44, 0, 7); x.fill();
  x.fillStyle = '#ffffffcc';
  for (const [cx, cy, s] of [[220,80,1],[560,58,0.8],[900,96,0.9]]) {
    x.beginPath(); x.ellipse(cx, cy, 62*s, 20*s, 0, 0, 7); x.ellipse(cx+42*s, cy+6*s, 44*s, 16*s, 0, 0, 7); x.fill(); }
  x.fillStyle = ['#7fb85c','#69a84b','#a98a4b','#aebfd0'][season];
  x.beginPath(); x.ellipse(180, 330, 420, 130, 0, 3.14, 7); x.ellipse(1080, 320, 480, 140, 0, 3.14, 7); x.fill();
  x.fillStyle = ['#8fce6a','#7cbb58','#bfa15e','#c3d2e2'][season]; x.fillRect(0, 330, W, H - 330);
  // cottage + fence + tree
  rr(x, 44, 196, 150, 104, 8, '#f3e2c2'); x.fillStyle = '#a34a32';
  x.beginPath(); x.moveTo(32, 200); x.lineTo(119, 140); x.lineTo(206, 200); x.closePath(); x.fill();
  rr(x, 100, 244, 38, 56, 5, '#7a4a2b'); rr(x, 58, 222, 32, 32, 4, '#bfe6f2'); rr(x, 150, 222, 32, 32, 4, '#bfe6f2');
  x.fillStyle = '#8a623e'; for (let i = 0; i < 22; i++) x.fillRect(230 + i * 48, 292, 9, 42);
  x.fillRect(226, 304, 1050, 7);
  x.fillStyle = '#6b4426'; x.fillRect(1216, 210, 16, 96);
  x.fillStyle = ['#4e9a4e','#3f9142','#d98a3d','#dfe9f2'][season];
  for (const [cx, cy, r] of [[1224,168,58],[1186,198,40],[1262,198,40]]) { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }

  // beds with crops at several stages
  for (let i = 0; i < COLS * ROWS; i++) { const b = g.beds[i], p = bedXY(i);
    rr(x, p.x - 4, p.y - 4, p.w + 8, p.h + 10, 12, '#7a4a2b');
    rr(x, p.x, p.y, p.w, p.h, 9, b.water > 0.55 ? '#4a2f1d' : '#6b4426');
    x.strokeStyle = '#00000026'; x.lineWidth = 3;
    for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(p.x + 6, p.y + k * 18); x.lineTo(p.x + p.w - 6, p.y + k * 18); x.stroke(); }
    if (b.crop >= 0) for (let k = 0; k < 4; k++)
      cropPlant(x, p.x + 18 + k * 22, p.y + 58 - (k % 2) * 16, b.crop, b.stage, 0.95);
    else txt(x, '· empty ·', p.x + p.w / 2, p.y + 44, 14, '#e8d9b8', 0, 'center');
    // water + soil meters
    rr(x, p.x + 4, p.y + p.h - 9, 42, 5, 2, '#00000055'); rr(x, p.x + 4, p.y + p.h - 9, 42 * b.water, 5, 2, '#57b6e8');
    rr(x, p.x + 52, p.y + p.h - 9, 42, 5, 2, '#00000055'); rr(x, p.x + 52, p.y + p.h - 9, 42 * b.soil, 5, 2, '#a8d94e');
    if (g.hover === i) { x.strokeStyle = '#fff3b0'; x.lineWidth = 4;
      x.beginPath(); x.roundRect(p.x - 7, p.y - 7, p.w + 14, p.h + 16, 14); x.stroke(); } }
  gardener(x, 1052, 560, g.time, g.splash);

  // title + season calendar
  rr(x, 24, 18, 560, 86, 16, '#20331fdd');
  txt(x, 'EMBERHOLLOW', 44, 58, 38, '#ffe9a8', 1);
  txt(x, '4 seasons · 24 beds · 6 crops — plant what the season rewards', 44, 86, 16, '#d9ecc8');
  rr(x, 612, 18, 644, 86, 16, '#20331fdd');
  txt(x, `${SEASONS[season]} · Day ${seasonDay(g)} of ${SEASON_DAYS}   ·   ${g.weather}`, 634, 50, 22, '#fff8e7', 1);
  for (let s = 0; s < 4; s++) for (let d = 0; d < SEASON_DAYS; d++) {
    const cx = 640 + (s * SEASON_DAYS + d) * 21, on = s === season && d === seasonDay(g) - 1;
    x.fillStyle = on ? '#ffd94d' : ['#7ec850','#f6b73c','#e07b24','#9fd8e8'][s] + '88';
    x.beginPath(); x.arc(cx, 80, on ? 8 : 5.5, 0, 7); x.fill(); }
  txt(x, `🪙 ${g.coins}`, 1240, 50, 24, '#ffe9a8', 1, 'right');

  // seed + harvest inventory
  rr(x, 24, 330, 238, 330, 16, '#20331fe6');
  txt(x, 'SEED & HARVEST', 42, 362, 18, '#ffe9a8', 1);
  CROPS.forEach((c, i) => { const y = 392 + i * 44;
    if (g.seedSel === i && g.tool === 0) rr(x, 34, y - 24, 218, 38, 9, '#ffffff2e');
    cropPlant(x, 58, y + 4, i, 3, 0.62);
    txt(x, c.name, 82, y - 2, 15, '#fff8e7', 1);
    txt(x, `seed ×${g.seeds[i]}  harvest ×${g.harvest[i]}  ${c.days}d · ${c.price}c`, 82, y + 16, 13, '#cfe3bb'); });
  // orders
  rr(x, 1018, 122, 238, 196, 16, '#20331fe6');
  txt(x, 'ORDERS', 1036, 152, 18, '#ffe9a8', 1);
  g.orders.forEach((o, i) => { const y = 182 + i * 46;
    cropPlant(x, 1056, y + 8, o.crop, 3, 0.6);
    txt(x, `${o.need}× ${CROPS[o.crop].name}`, 1080, y, 15, '#fff8e7', 1);
    txt(x, `${o.who} · pays ${o.pay}c`, 1080, y + 18, 13, '#cfe3bb'); });

  // toolbar + message + end day
  rr(x, 286, 706, 708, 76, 16, '#20331fe6');
  TOOLS.forEach((t, i) => { const bx = 302 + i * 118;
    rr(x, bx, 720, 106, 48, 12, g.tool === i ? '#ffd94d' : '#ffffff26');
    txt(x, ['🌱 Plant','💧 Water','🧺 Harvest','♻ Compost'][i], bx + 53, 750, 16,
      g.tool === i ? '#20331f' : '#fff8e7', 1, 'center'); });
  rr(x, 786, 720, 192, 48, 12, '#e07b24');
  txt(x, `☀ End Day ${g.day} →`, 882, 750, 18, '#fff', 1, 'center');
  rr(x, 24, 706, 246, 76, 16, '#20331fe6');
  txt(x, `Sold ${g.sold} · earned ${g.earned}🪙`, 42, 736, 16, '#ffe9a8', 1);
  txt(x, 'Click beds · keys 1–4 tools', 42, 760, 13, '#cfe3bb');
  rr(x, 1018, 706, 238, 76, 16, '#20331fe6');
  txt(x, g.msg.slice(0, 30), 1034, 736, 13.5, '#fff8e7');
  txt(x, g.msg.slice(30, 62), 1034, 758, 13.5, '#cfe3bb');
}
