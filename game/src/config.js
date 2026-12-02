// Emberhollow crop table: every crop pays off on a different schedule and
// each season rewards a different planting choice (criterion: real choice).
export const CROPS = [
  { id:'radish',  name:'Ember Radish', days:2, price:14, seed:4,  color:'#e2452f', leaf:'#3f9e4d', season:0 },
  { id:'pea',     name:'Sky Pea',      days:3, price:22, seed:6,  color:'#7ec850', leaf:'#2e7d46', season:0 },
  { id:'sunmelon',name:'Sunmelon',     days:5, price:48, seed:12, color:'#f6b73c', leaf:'#4c9a3f', season:1 },
  { id:'tomato',  name:'Lantern Tomato',days:4,price:38, seed:10, color:'#d63a2a', leaf:'#357a3d', season:1 },
  { id:'pumpkin', name:'Hearth Pumpkin',days:7,price:85, seed:18, color:'#e07b24', leaf:'#5d8a35', season:2 },
  { id:'frostkale',name:'Frost Kale',  days:4, price:44, seed:11, color:'#9fd8e8', leaf:'#3a7d8c', season:3 },
];
export const SEASONS = ['Spring','Summer','Autumn','Winter'];
export const SEASON_DAYS = 7, COLS = 6, ROWS = 4;
export const TOOLS = ['Plant','Water','Harvest','Compost'];
