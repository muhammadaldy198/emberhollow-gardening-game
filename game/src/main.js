// Emberhollow entry point: ?shot=spring|summer|harvest renders a season.
import { newGame } from './state.js';
import { draw } from './render.js';
import { bindInput } from './input.js';

// Revised: the cover opens mid-season, beds already telling the story.
const canvas = document.getElementById('c'), ctx = canvas.getContext('2d');
const shot = new URLSearchParams(location.search).get('shot') || 'spring';
const g = newGame(shot);
bindInput(canvas, g);
(function frame(t) { g.time = t / 1000; draw(ctx, g); requestAnimationFrame(frame); })(0);
