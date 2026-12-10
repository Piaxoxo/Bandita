# Experiment: stiletto in pink glass (Phase 6 proof of concept)

Isolated from the site. Nothing here is imported by `app/` or `components/`. Do not integrate before the client approves (F-019).

## What it shows

The signature object walks across the headline "Brav war gestern." and kicks the letters of "Brav" away. Scroll progress drives the walk (`setT(t)`, `t` in 0..1). The letters are separate planes with simple gravity. The shoe is a fully procedural mesh (`stiletto.js`): sole outline and pitch from two curves, vamp and counter as parametric shells, heel as a swept cone. Materials: pink glass (transmission) outside, pink lacquer inside.

## Files

- `stiletto.js`: geometry (`buildStiletto`), outline (`halfWidth`), pitch (`soleY`), materials (`glassMaterial`, `lacquerMaterial`). Units are centimetres, shoe length 24, heel 10.5.
- `index.html`: scene, headline planes, timeline, slider. `?t=0.5` renders one frame and sets `document.title` to `ready` (used for headless rendering). `?dpr=1` fixes the pixel ratio.
- `stiletto-poc.mp4`: 48 frames rendered headless (swiftshader), 16 fps.
- `stiletto-poc-sheet.png`: six of those frames.

## Running it

Needs `three` from the repository's `node_modules` (importmap points to `../../node_modules/three`). Serve the repository root (`npx serve .`) and open `/experiments/stiletto/`, or open the file directly in a browser that allows file access to modules.

Headless frames (from the repository root, Playwright and Chromium preinstalled in the cloud container):

```
node /path/to/stiletto-frames.js <out-dir> <frames>
ffmpeg -framerate 16 -i <out-dir>/f%03d.png -vf "scale=1280:-2,format=yuv420p" -c:v libx264 -crf 22 stiletto-poc.mp4
```

The frame script used for the PoC is reproduced below so the render can be repeated:

```js
const { chromium } = require("playwright");
(async () => {
  const [out, frames = 48] = [process.argv[2], parseInt(process.argv[3] || "48")];
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--allow-file-access-from-files"] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  for (let i = 0; i < frames; i++) {
    await page.goto(`file://${process.cwd()}/experiments/stiletto/index.html?t=${(i / (frames - 1)).toFixed(3)}&dpr=1`, { waitUntil: "networkidle" });
    await page.waitForFunction(() => document.title === "ready", null, { timeout: 120000 });
    await page.screenshot({ path: `${out}/f${String(i).padStart(3, "0")}.png` });
  }
  await browser.close();
})();
```

## Known limits of the PoC

- The shell geometry is a parametric approximation: the toe box and the counter are smooth but not couture-grade. The production model is planned in Blender (brief B-01 in `project/phases/06-assets/production-briefs.md`).
- Letter physics is not deterministic across machines unless `?t=` is used (seeded random).
- Transmission needs a render target; on tier B/C the material falls back to transparent glass or a pre-rendered sequence (asset A-24).
