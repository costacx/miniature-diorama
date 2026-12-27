# Mini manual

## 1. Build your first model

Copy the `assets` folder, and replace `scene.js` with this:

```js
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
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.5 1.4 2.6 5.5`. Render it: `python3 scripts/capture.py FOLDER video`.

The board is at `y = 0`. `x` goes to the right, `y` up, and `z` comes to the camera. One unit is about 2 cm of the real model: a person is 0.9 tall, and a house of two floors, 4.

## 2. The tools

**The table**

| Tool | What it does |
|---|---|
| `table()` · `workshop(color)` | the wooden table · a cup of pencils and lamps out of focus, behind |
| `board(w, d, z, ground)` | the board of the model. `ground`: a paint, or nothing for cobbles |
| `pavement(x, z, w, d)` · `rails(z, w)` | stone slabs · tram rails |
| `pencil(x, z, turn, color)` · `paintPot(x, z, color)` · `brush(x, z, turn)` · `coffee(x, z)` | big things of the table. The board ends where they begin |

**Buildings**

| Tool | What it does |
|---|---|
| `house(x, y, z, w, h, d, {wall, floors, cols, shop, sh, door, tile, on, ry})` | `shop: ['NAME', awning colour, sign colour]`. `sh`: shutters. `tile: false`, flat roof. `on`: how many windows have light |
| `tower(x, y, z, {h, wall, cap})` | clock tower. `userData.clock(9.5)` is half past nine |
| `stairs(x, y, z, w, n)` | steps that go up and away |
| `roof(a, d, x, y, z, parent, color)` · `win(…)` · `awning(…)` · `pots(…)` | the parts, for your own buildings |
| `sign(text, w, h, {bg, fg, shine, frame}, x, y, z)` | a painted board that shines at night. `frame: false`, only the letters |

**The street**

| Tool | What it does |
|---|---|
| `person(x, y, z, coat, turn, trousers)` | a figure on its base |
| `tree(x, y, z, size, color)` · `bush(x, y, z, size)` | leaves of model railway |
| `lampPost(x, y, z)` · `bulbs([x, y, z], [x, y, z], n, sag)` | street lamp · string of bulbs |
| `tram(x, y, z, {color, name})` | a tram with passengers |

**Your own pieces:** `box(w, h, d, paint, x, y, z, parent)` · `cyl(top, bottom, h, …)` · `ball(r, …)` · `group(x, y, z)`. With `paint(color, rough)` by hand, `tin(color)` smooth, or `glow(color, power)` for what shines.

**Moving them**

| Tool | What it does |
|---|---|
| `place(thing, t, start)` | an invisible hand puts it on the board |
| `hop(thing, t, every, high, late)` | little jumps |
| `lights(k)` | the lamps, one by one. 0 off, 1 all |
| `studio.night` | 0 day, 1 night |

**The camera:** `studio.shot = { at, to, lens, focus, blur }`. `at`: where it is. `to`: where it looks. `lens`: its angle; a small number is a long lens. `focus`: the point that is sharp. `blur`: how much the rest melts, 0 to 100. And `film(t, [[second, shot], [second, shot, how long the trip is]])` goes from one to the next.

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. Your shop, in small

1. Look at the real front: how many windows, which colours, what is on the pavement.
2. `house` with those numbers, and `shop: ['YOUR NAME', …]`.
3. Add only two things that everybody recognises: the green bench, the lemon tree.
4. Put people in a queue. An empty shop is sad, also in small.

## 4. A piece that is not in the list

```js
const van = (x, z, color) => {
  const q = group(x, 0.1, z);
  box(2, 0.9, 0.9, paint(color, 0.35), 0, 0.75, 0, q); box(0.7, 0.6, 0.86, paint(color, 0.35), 1.3, 0.6, 0, q);
  box(0.05, 0.3, 0.7, tin('#1c2a36', 0.1), 1.66, 0.72, 0, q);
  for (const X of [-0.6, 1.1]) for (const s of [-1, 1]) cyl(0.24, 0.24, 0.12, paint('#222222'), X, 0.24, s * 0.44, q, 20).rotation.x = Math.PI / 2;
  ball(0.09, glow('#fff0c0', 8), 1.68, 0.5, 0.25, q); return q;
};
```

Start with boxes. Then add one round thing, one that shines, and a name.

## 5. Choose the shot

| You want | `at` | `lens` | `blur` |
|---|---|---|---|
| The whole model on the table | `[13, 39, 62]` | 26 | 46 |
| A street | `[5, 20, 38]` | 29 | 58 |
| One character | `[4.6, 9.5, 28]` | 24 | 60 |
| A sign or a plate | in front of it, a little higher | 28 | 64 |

## 6. The sounds

Each sound is `[second, type, volume, more]`: `knock` wood on wood, `thud`, `tick`, `switch`, `tram` with its seconds, `ding`, `whoosh`, `pop`, and `box`, a music box with its note. Note 72 is a C. For a town at night: 76, 79, 84, 83, 79, 76, 77, 81, 86. `place` touches the board 0.26 seconds after its start: put the `knock` there.

## 7. Prompts to copy

**A restaurant that opens**
> Use the miniature-diorama skill. Vertical 6-second video: a tiny pizzeria is built on a worktable, night comes, its windows light up, and a queue hops at the door. A sign falls in front: "OPENING FRIDAY".

**An estate agent**
> Use the miniature-diorama skill. A street of five small houses. One after another lights up, and the last one gets a "SOLD" sign. End with our name on a plate. 12 seconds, 1080x1920.

**A car rental**
> Use the miniature-diorama skill. A little red car leaves the airport, goes along a coast road with palms, and stops at a white village by the sea. The camera goes back, and everything is on a table, next to a real key.

**A town at Christmas**
> Use the miniature-diorama skill. Our square with its church and market stalls. Snow falls, bulbs light up one by one, and a tiny choir hops. Title: "SEE YOU IN THE SQUARE".

**A still**
> Use the miniature-diorama skill. One vertical picture of a bookshop on a rainy night, seen from above, with one person under a red umbrella, and a cup of coffee behind.

To correct a result, name the piece and the change: "a larger sign", "more people", "the focus on the door", "less blur", "windows less yellow".

## 8. If it does not look right

| You see | Do this |
|---|---|
| It looks like a video game | More `blur`, a longer lens, and one big thing of the table |
| The hero is not sharp | Take `focus` to its position |
| A sign cannot be read | Make it larger, or bring the plane of focus to its `z` |
| Everything is yellow | Fewer lamps near the walls, or `on: 0.4` in the houses |
| A piece is not seen after a jump in time | Call `place` for it in every picture, or set `thing.visible = true` |
| Words are cut in a sign | Make the sign wider: the letters take its height |
| It takes too long | Test with sheets. For a draft: `video --size 540x960` |
