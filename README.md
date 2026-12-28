# Miniature Diorama

**A scale model animation skill for AI agents.** Hand-painted houses with tiled roofs, tiny people on their bases, a tram and shop windows with light, on a board, over a worktable. All in real 3D and seen through a macro lens, so that you want to touch it. All in code: no image generator and no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="A white village is built piece by piece on a table. Night falls, windows light up, and a small tin robot jumps on the roof of a tram"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. Hills, houses and a clock tower fall on the board, one by one. The people arrive, and a tin robot. Night falls, and the windows light up one after another. In the second row the last tram comes, the robot jumps on its roof, and they go. The camera goes back, and we see how small it all is, next to a pencil and a cup of coffee. Somebody leaves a name plate in front.

## Install

```bash
npx skills add costacx/miniature-diorama
```

Or copy `skills/miniature-diorama/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the miniature-diorama skill. Vertical 6-second video: a tiny pizzeria is built on a worktable, night comes, its windows light up, and a queue hops at the door. A sign falls in front: "OPENING FRIDAY".

> Use the miniature-diorama skill. A street of five small houses. One after another lights up, and the last one gets a "SOLD" sign. End with our name on a plate. 12 seconds, 1080x1920.

More prompts, and a step-by-step guide, in the [mini manual](skills/miniature-diorama/MANUAL.md).

## What it does

- **Buildings by the metre:** walls, floors, shutters, flower pots, awnings, signs and roofs, tile by tile.
- **A macro lens** with a real plane of focus, and lamps that melt into discs.
- **Day and night,** with windows that light up one by one.
- **Pieces that an invisible hand puts,** and people who hop on their bases.
- **A street with life:** tram, lamp posts, trees, strings of bulbs, cafe tables.
- **The things of the table,** to tell how small it is.
- **Shots** that go from one to the next without a cut.
- **MP4 export** in any size, with wood, bells, a tram and a music box.

## Frames

| | | |
|---|---|---|
| ![The robot waits for the tram at night](media/frame-1.jpg) | ![The whole model on the table](media/frame-2.jpg) | ![The name plate, with the village behind](media/frame-3.jpg) |

## Second example: pizzeria

<p align="center"><img src="media/example-2.jpg" width="800" alt="Five frames of the second example. A tiny pizzeria switches its lights on"></p>

A tiny pizzeria switches its lights on. It is short on purpose, so that you can read all its code in one minute: [`pizzeria.js`](skills/miniature-diorama/examples/pizzeria.js). [Watch it with sound](media/example-2.mp4). To see it move, copy it over `assets/scene.js`.

## Near the surface

<p align="center"><img src="media/details.jpg" width="800" alt="Four details of the example video at full size"></p>

Four details of the main example at full size, to see how it is made. The numbers behind it, a palette and five ways to begin are in the [style reference](skills/miniature-diorama/references/style.md).

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/miniature-diorama/scripts/requirements.txt
python3 skills/miniature-diorama/scripts/capture.py skills/miniature-diorama/assets sheet   # contact sheet
python3 skills/miniature-diorama/scripts/capture.py skills/miniature-diorama/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/miniature-diorama/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [chalkboard](https://github.com/costacx/chalkboard) | chalk, dust and a duster that never cleans well |
| [flipbook](https://github.com/costacx/flipbook) | pencil drawings on paper that a thumb makes run |
| [low-poly](https://github.com/costacx/low-poly) | a faceted world of flat triangles and clean light |
| [kinetic-typography](https://github.com/costacx/kinetic-typography) | words that act what they say |
| [oil-painting](https://github.com/costacx/oil-painting) | thick paint, canvas and a visible brush |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [psychedelic](https://github.com/costacx/psychedelic) | melting posters, liquid letters and colours that vibrate |
| [blacklight](https://github.com/costacx/blacklight) | fluorescent paint that only glows in the dark |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [pointillism](https://github.com/costacx/pointillism) | thousands of dots that mix in your eye |
| [art-nouveau](https://github.com/costacx/art-nouveau) | whiplash lines, flowers and golden halos |
| [paper-quilling](https://github.com/costacx/paper-quilling) | rolled strips of paper standing on their edge |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for three.js, the font and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
