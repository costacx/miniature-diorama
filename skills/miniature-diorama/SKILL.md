---
name: miniature-diorama
description: >-
  Builds miniature worlds in code, in real 3D: hand-painted houses with tiled roofs, tiny people on their bases, trams,
  lamp posts and lit shop windows on a board, over a worktable, seen through a macro lens with a very thin focus,
  exported as MP4 (vertical 9:16 or any size). Use when something should look like a scale model, a model railway, a
  tilt-shift photo or a tiny town, or when the user asks for diorama en miniatura or maqueta. Not for architectural
  plans to measure, for 3D files to print, or for paper and cardboard sets.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.1.0"
---

# Miniature Diorama

It must look like something that **fits on a table and that somebody made with patience**. `assets/mini.js` has the workshop, `assets/stage.js` the macro lens, the light and the clock, and `assets/scene.js` a finished example.

Answer, and write the signs, in the user's language.

## The seven rules

1. **The lens makes the scale.** A thin plane of focus, and everything else melts. Without blur it is only a video game.
2. **Look from above,** with a long lens: `lens` from 22 to 30, and the camera far. Never at street level with a wide angle.
3. **Show something real and big** in some shot: a pencil, a cup of coffee, a paint pot.
4. **Handmade means small errors.** Tiles are not equal, paint has marks, and figures have a base.
5. **Fill the front, simplify the back.** Flowers, chairs and people go where the focus is.
6. **Light tells the story.** By day you see how it is made, and by night it comes alive.
7. **One hero,** with more light, more colour and more size than the rest.

## Steps

1. **Choose one corner of a world:** a street, a shop, a farm, a harbour. Not a whole city.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the buildings, the hero, the signs and the signature.
3. **Build in this order:** `table`, `workshop`, `board`, ground, large buildings, street, people. The build is outside of `paint`, so that it happens only once.
4. **Choose two or three shots,** each with its `focus` on what matters, and join them with `film`.
5. **Decide day or night** with `studio.night`, and the lamps with `lights(k)`.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. With no graphics card, each pose takes a few seconds: 12 seconds of video can need about ten minutes. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts.

`references/style.md` has the numbers behind the look, a palette, times and five subjects: read it before you choose colours and speeds. `examples/pizzeria.js` is a second, shorter scene.

## How it moves

- **Pieces are put by hand:** they fall from above, touch the board, and bounce a little. `place` does it.
- **People do not walk, they hop,** all in one piece, because their feet are glued to a base.
- **Vehicles go on rails,** with a small tremble, and they brake slowly.
- **The camera is heavy.** Long and slow, never by hand. One movement for each idea.
- **Lights come one by one,** never all at the same time.
- **The best surprise is the scale:** go back until we see the table.

## Before rendering

- [ ] The point of focus is on the hero, or on the text, in every shot.
- [ ] You can read each sign that matters.
- [ ] Nothing floats: feet, wheels and houses touch the ground.
- [ ] At night, the windows are the brightest thing, and there are still some without light.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth.

## Do not

- Copy a real building, a known toy or a brand of models, unless it belongs to the user.
- Put names of real businesses on the shops, except the user's own.
- Fill the frame with things in focus. Then nothing is small.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. three.js and the font are included, so it works offline. The font has the letters of the western European languages.
