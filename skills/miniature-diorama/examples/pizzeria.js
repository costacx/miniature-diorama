// pizzeria.js: second example. A tiny pizzeria switches its lights on. Copy it over assets/scene.js to see it.
import { run, ease, ramp, sway } from './stage.js';
import { table, board, pavement, workshop, pencil, coffee, group, box, house, lampPost, tree, person, sign, place, hop, lights, paint } from './mini.js';

// 1. the table, the board and the big things
table(); workshop('#a8483a'); board(11, 9, 0, paint('#6d7f86')); pavement(0, 1.4, 11, 3); pencil(-1, 8.2, 0.12); coffee(9.5, 1);

// 2. the pieces, in the order in which they are put
const shop = house(0, 0.16, -1.6, 5, 4.6, 3.2, { wall: '#f3dfc0', cols: 3, sh: '#2e6f9e', on: 1, shop: ['PIZZA', '#b8392f', '#5e1712'] });
const pieces = [shop, tree(-3.9, 0.16, -0.6, 1.2), tree(4, 0.16, -1, 1), lampPost(-2.9, 0.16, 1.9), lampPost(3.1, 0.16, 1.9)];
const bench = group(2, 0.16, 1.1); box(1.2, 0.08, 0.4, paint('#8a5a34'), 0, 0.4, 0, bench); for (const s of [-0.5, 0.5]) box(0.08, 0.4, 0.36, paint('#333333'), s, 0.2, 0, bench); pieces.push(bench);
const queue = ['#c0392b', '#3d6f9e', '#e0b040', '#3e8a5a', '#7a4a8a'].map((c, i) => person(-0.2 + i * 0.62, 0.16, 1.9 + 0.12 * (i % 2), c, -1.2));
const title = sign('OPENING FRIDAY', 6.4, 1.3, { bg: '#5e1712', shine: 1.1 }, 0, -0.2, 6.2);                 // a board in front

// 3. two shots: near, and a little farther
const NEAR = { at: [5, 9, 23], to: [0, 2.6, 0], lens: 24, focus: [0, 1.4, 1.6], blur: 60 };
const FAR = { at: [2, 15, 33], to: [0, 1.8, 1], lens: 27, focus: [0, 0.5, 5], blur: 50 };

// 4. the story: it is built, night comes, the lights go on, and the queue moves
function paintScene(t, studio) {
  const k = ease(ramp(t, 0, 5)); studio.shot = Object.fromEntries(Object.keys(NEAR).map((q) => [q, Array.isArray(NEAR[q]) ? NEAR[q].map((v, i) => v + (FAR[q][i] - v) * k) : NEAR[q] + (FAR[q] - NEAR[q]) * k]));
  studio.night = ease(ramp(t, 1.9, 0.8)); lights(ramp(t, 2.3, 0.8));
  pieces.forEach((p, i) => place(p, t, 0.1 + i * 0.16)); queue.forEach((p, i) => t < 2 ? place(p, t, 1.1 + i * 0.09, 0.3, 4) : hop(p, t, 0.5, 0.08, i * 0.2));
  place(title, t, 3.2, 0.45, 9); title.rotation.x = -0.15;
}
run({ paint: paintScene, dur: 6, sounds: [...pieces.map((_, i) => [0.36 + i * 0.16, 'knock', 0.7]), ...queue.map((_, i) => [1.28 + i * 0.09, 'tick', 0.6]), [2.3, 'switch', 0.8], [2.6, 'switch', 0.8], ...[72, 76, 79, 84, 83, 79, 76, 77, 81, 84].map((n, i) => [2.4 + i * 0.3, 'box', 0.7, n]), [3.48, 'thud', 0.8]] });
