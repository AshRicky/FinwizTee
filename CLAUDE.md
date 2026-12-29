# The Bullring shirt, by Finwiz

One oversized T-shirt in thirteen colours, its print files, and the web page that shows it. Finwiz is a student finance club; the bull is its mark. "Owner" means the person you work for. They judge with their eyes: show pictures, keep words plain and few. This repository is public, so write nothing private into it.

**State, 2026-12-30:** design chosen, print sheets ready, page built. Not printed yet, orders not open.

## Never

- Publish, push or spend money without the Owner's clear go-ahead for that step.
- Put anything from `local/` online. It holds other people's reference photos, fonts without a known licence, old rounds and prompts. Git ignores it.
- Name the college, the city or members on the shirt or the page. It is about the club alone.
- Use names, logos or symbols of other brands. The shirts borrow colours and mood only. Shown names: Toxic, Web, Silver, Captain. In file names they are still `venom`, `spider`, `silver`, `captain`.
- Invent a price, a delivery time, an order link or a size chart. None exists yet.

## The shirt

- **Back:** THE, spaced out on a line, over an arched graffiti BULLRING from sleeve to sleeve, a swash, two diamonds with drips. One master lettering, the sharp one.
- **Front, locked:** striped one-ink bull, FINWIZ, SINCE 2018, centred on the chest. Only colours change. Never mirror the bull; he looks left.
- **Thirteen colours:** burgundy, white, toxic, captain, web, money, glitch, acid, silver, outline, morning, day, midnight. Data: `SHIRTS` in `tools/print.mjs`, `LOOKS` in `tools/wear.cjs`.
- **Silver must shine:** metallic fabric and glossy red foil, never grey cotton and flat red.
- **Sizes to confirm on a sample:** back print 860 mm and front print 180 mm on a body 580 mm wide (1.48 and 0.31 times the body). The first tech pack said 680 and 140 mm, but its own drawing and the photos show the larger ones. The back print crosses both sleeve seams.
- 300 GSM cotton, 30 mm collar and dropped shoulders come from the tech pack in `source/base/`.
- The lettering came out of an image tool that was fed pictures of fonts. Settle the licence question before selling.

## Folders

| Folder | Holds |
|---|---|
| `docs/` | The web page. GitHub Pages serves this folder. `index.html` and `shirts.js` are generated: change `tools/page.html` and `tools/page.mjs` instead. `page.css` and `page.js` are written by hand |
| `print/` | `Finwiz_print_sheets.pdf` (16 pages for the printer) and `files/<shirt>/back.svg` and `front.svg` in real millimetres, one group for each ink |
| `photos/` | Every shirt in the brown studio, and in its own coloured room |
| `source/` | `base/` the Owner's original pictures, `parts/` the photo taken apart into masks, `shapes.json` the traced art, `glyphs.json` the single letters |
| `tools/` | Everything that makes the above |
| `work/`, `local/` | Only on the Owner's computer |

## Making things

Once: `npm install` (only `sharp`). `tools/edge.mjs` drives Microsoft Edge without a window for the PDF and for test pictures.

```
npm start                                                    the page on http://localhost:4187
node tools/page.mjs sharp                                    writes docs/index.html, shirts.js and the photo crops
node tools/print.mjs sharp 9621                              writes the PDF and the SVG files (needs work/cutout)
node tools/wear.cjs sharp source/parts photos/studio studio  dyes and prints the shirts, also writes work/cutout
node tools/wear.cjs sharp source/parts photos/world world    the same in their own rooms
LAYERS=docs/img BASE=1 node tools/wear.cjs sharp source/parts work/tmp studio    the layers the page is dressed with
node tools/parts.cjs, trace.cjs, glyphs.cjs, etch.cjs        only when an original picture changes
```

**A new colour:** add it to `LOOKS` (wear.cjs) and `SHIRTS` (print.mjs), then to `ROOM` and `SAY` (page.mjs), run wear.cjs three times (studio, world, layers), then print and page. All photos of the pair lie on each other to the pixel, so cloth, print and jeans stack freely.

## The page

- **Headlines** are written with the shirt's own letters. Only B, U, L, R, I, N, G exist: BULL RUN, BRING, BIG, RING. Everything else is Anton, text is Saira (both open licences in `docs/font/OFL.txt`).
- **Changing colour:** the new room slides in from the right behind one slanted edge (`dress` in page.js). It is painted first and moved after, and it only moves layers.
- **Bull run:** thirteen shirts walk past while you scroll. Names take turns, one behind the heads, the next in front of the legs, so neighbours never overlap. A shirt with its name below needs jeans that contrast with the letters.
- **The bull in the wall:** only in Bull Run and A little bull up front. A giant etched ink bull looks in from the right side, cropped by the edge, always a shade darker than the room, never white (`source/base/etch_bull.webp`, made by the Owner; `node tools/etch.cjs sharp` presses it into `docs/img/etch-deep.webp` for dark rooms and `etch-soft.webp` for pale ones). He belongs to the room's background, never lies over a mannequin and does not move. `--edge --ew --ey` in page.css place him. Rejected: in the middle (covers too much), in many sections (repetitive), in white. Two sections at most.
- **Depth:** big word, both mannequins and the print move at different speeds. Floating pieces are stacked cut-outs of the real art.
- Works without a mouse, with the keyboard, with reduced motion and without JavaScript. Keep all four.
- The choice is copied as text, because there is no shop. Orders are "not open yet" on the page.

## What the Owner likes and rejects

- Wants loud, cool, spectacular, and easy on the eyes: **one object, one direction, under a second.**
- Rejected for the shirt: a small emblem on an empty shirt (too basic), all-over fantasy art (too extreme), stacked shadows, computer fonts, letters drawn by an assistant.
- Rejected for the page: a clean shop look with calm headings (boring), dripping paint over the whole screen (heavy, hard to watch), a bull running at the front of the transition, names that overlap.
- Dislikes modelled 3D objects ("looks cheap"); real art cut into layers is fine.
- Colour play means offsets to different sides and see-through inks, not one shadow pulled down.
- Wants complete files for professionals: names, hex, RGB, CMYK, sizes, inks, fabric.
- Short text with humour works ("We print money. Legally.").

## Checks before you say it is done

Look at it yourself at 1440, 1024 and 390 wide. No sideways scrolling, no console errors, every picture loads, 55 frames or more while scrolling and while changing colour. Measure with other programs closed, because results jump on a busy computer. Last measured during a busy moment: mostly 53 to 60 during a colour change, once each round as low as 34 to 37 (acid).

## Open

1. Price, order link or contact, final size chart.
2. A printed sample: sizes, seams, Pantone matches, foil and neon.
3. Which of the thirteen colours to sell, and whether members get their name on the back.
4. Colour changes could still be lighter on slow laptops.
