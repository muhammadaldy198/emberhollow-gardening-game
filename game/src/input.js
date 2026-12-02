// Input: click beds/tools/inventory, keys 1-4 pick tools, Space ends day.
import { bedXY } from './render.js';
import { actOnBed, endDay } from './state.js';
import { COLS, ROWS } from './config.js';

export function bindInput(canvas, g) {
  const pos = e => { const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * 1280, y: (e.clientY - r.top) / r.height * 800 }; };
  canvas.addEventListener('mousemove', e => { const p = pos(e); g.hover = -1;
    for (let i = 0; i < COLS * ROWS; i++) { const b = bedXY(i);
      if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) g.hover = i; } });
  canvas.addEventListener('click', e => { const p = pos(e);
    if (g.hover >= 0) return actOnBed(g, g.hover);
    for (let i = 0; i < 4; i++)
      if (p.x > 302 + i * 118 && p.x < 408 + i * 118 && p.y > 720 && p.y < 768) g.tool = i;
    if (p.x > 786 && p.x < 978 && p.y > 720 && p.y < 768) endDay(g);
    for (let i = 0; i < 6; i++)
      if (p.x > 24 && p.x < 262 && p.y > 368 + i * 44 && p.y < 406 + i * 44) { g.seedSel = i; g.tool = 0; } });
  addEventListener('keydown', e => {
    if (e.key >= '1' && e.key <= '4') g.tool = +e.key - 1;
    if (e.key === ' ') { e.preventDefault(); endDay(g); } });
}
