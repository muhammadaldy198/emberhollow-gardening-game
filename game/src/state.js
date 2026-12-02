// Game state: beds carry water and soil between days; orders and the
// season calendar decide what is worth planting now.
import { CROPS, COLS, ROWS, SEASON_DAYS } from './config.js';

export function newGame(shot) {
  const beds = [];
  for (let i = 0; i < COLS * ROWS; i++)
    beds.push({ crop: -1, stage: 0, water: 0.35 + (i % 5) * 0.13, soil: 0.5 + (i % 4) * 0.14, age: 0 });
  const g = {
    day: 7, coins: 186, tool: 1, seedSel: 3, beds, msg: 'Water the dry beds, then end the day.',
    seeds: [8, 6, 4, 5, 2, 3], harvest: [12, 7, 3, 5, 1, 0], sold: 41, earned: 612,
    orders: [ { crop: 3, need: 6, pay: 260, who: 'Mara the baker' },
              { crop: 2, need: 4, pay: 230, who: 'The ferry crew' },
              { crop: 0, need: 10, pay: 170, who: 'Old Fenwick' } ],
    weather: 'Sunny', hover: -1, splash: 0, time: 0,
  };
  // A living garden from the first frame: every growth stage on show.
  const plan = [3,3,2,0,1,-1, 0,1,3,2,4,3, 1,0,-1,3,2,4, 5,5,0,1,-1,2];
  plan.forEach((c, i) => { if (c >= 0) { const b = beds[i];
    b.crop = c; b.age = (i * 7) % (CROPS[c].days + 1);
    b.stage = Math.min(3, Math.floor(b.age / CROPS[c].days * 4)); } });
  if (shot === 'summer') { g.day = 11; g.weather = 'Warm rain'; g.tool = 2;
    g.msg = 'Summer pays double for Sunmelon and Lantern Tomato.'; }
  if (shot === 'harvest') { g.day = 19; g.tool = 2; g.coins = 342;
    g.msg = 'Autumn: Hearth Pumpkins are ripe — harvest before frost.'; }
  return g;
}
export const seasonOf = g => Math.floor((g.day - 1) / SEASON_DAYS) % 4;
export const seasonDay = g => (g.day - 1) % SEASON_DAYS + 1;

export function actOnBed(g, i) {
  const b = g.beds[i];
  if (g.tool === 0 && b.crop < 0 && g.seeds[g.seedSel] > 0) {
    g.seeds[g.seedSel]--; b.crop = g.seedSel; b.age = 0; b.stage = 0;
    g.msg = `Planted ${CROPS[b.crop].name}. Water it today.`;
  } else if (g.tool === 1) { b.water = 1; g.splash = 1;
    g.msg = 'Watered. Moist soil carries into tomorrow.';
  } else if (g.tool === 2 && b.crop >= 0 && b.stage >= 3) {
    const c = CROPS[b.crop], bonus = seasonOf(g) === c.season ? 2 : 1;
    g.harvest[b.crop]++; g.coins += c.price * bonus; g.earned += c.price * bonus; g.sold++;
    g.msg = `Harvested ${c.name} +${c.price * bonus} coins${bonus > 1 ? ' (season bonus ×2)' : ''}.`;
    b.crop = -1; b.stage = 0; b.age = 0; b.soil = Math.max(0.2, b.soil - 0.25);
  } else if (g.tool === 3) { b.soil = Math.min(1, b.soil + 0.4);
    g.msg = 'Composted: richer soil, faster growth.';
  } else g.msg = b.crop < 0 ? 'Empty bed — pick Plant and a seed.' : 'Not ripe yet — water and end the day.';
}
export function endDay(g) {
  g.day++;
  const rain = g.weather.includes('rain');
  for (const b of g.beds) {
    if (rain) b.water = Math.min(1, b.water + 0.5);
    if (b.crop >= 0 && b.water > 0.25)
      b.age += (0.6 + b.soil * 0.7) * (seasonOf(g) === CROPS[b.crop].season ? 1.35 : 1);
    if (b.crop >= 0) b.stage = Math.min(3, Math.floor(b.age / CROPS[b.crop].days * 4));
    b.water = Math.max(0, b.water - 0.34);
  }
  g.weather = ['Sunny','Warm rain','Breezy','Sunny','Light rain'][(g.day * 3) % 5];
  g.msg = `Day ${g.day}: ${g.weather}. Crops grew overnight.`;
}
