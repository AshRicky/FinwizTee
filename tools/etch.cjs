// Turns the ink bull into a stamp that is pressed into the walls of the page. Usage: node tools/etch.cjs sharp
// etch-light.webp for dark rooms, etch-dark.webp for pale ones: a faint body, one edge in the light, the other in the shade.
const sharp = require(process.argv[2]), path = require("path"), D = path.join(__dirname, "../docs/img"), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
(async () => {
  const src = await sharp(path.join(__dirname, "../source/base/etch_bull.webp")).extract({ left: 275, top: 40, width: 1430, height: 1910 }).greyscale().negate().extractChannel(0).resize({ width: 800 }).blur(0.6).raw().toBuffer({ resolveWithObject: true }), w = src.info.width, h = src.info.height, A = Float32Array.from(src.data, (v) => sm(0.22, 0.97, v / 255)), P = 6, W = w + 2 * P, H = h + 2 * P, g = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : A[y * w + x]);
  for (const [name, fill, body, hi, lo] of [["light", 255, 0.115, 0.26, 0.32], ["dark", 0, 0.12, 0.44, 0.22]]) {
    const o = Buffer.alloc(W * H * 4); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const X = x - P, Y = y - P, v = g(X, Y), lit = cl(g(X - 2, Y - 2) - v) * hi, sh = cl(g(X + 2, Y + 2) - v) * lo, n = (y * W + x) * 4; let c = fill, a = v * body; if (lit > a && lit >= sh) { c = 255; a = lit; } else if (sh > a) { c = 0; a = sh; } o[n] = o[n + 1] = o[n + 2] = c; o[n + 3] = Math.round((a * 255) / 5) * 5; }
    const f = await sharp(o, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 40, alphaQuality: 55, effort: 6 }).toFile(path.join(D, `etch-${name}.webp`)); console.log(name, W, H, Math.round(f.size / 1024) + " KB");
  }
})();
