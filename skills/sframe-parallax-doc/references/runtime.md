# SFrame runtime

Copy [parallax.js](parallax.js) into the authored Comp if using the helpers. It is plain ES module code. Resolve the pinned Film import map from the installed sframe-film guide. Keep one data-film-surface and one mountFilm instance per placement. Bind the actual plates to visible Film models through createThreeRenderer or draw the objects with the Film canvas renderer. Supply the model roots and camera during setup. Keep stable IDs and update picking with the same transforms and clipping used for drawing. Exclude occluded objects from selection.

In SFrame.defineClip mount, decode all assets and await font readiness. In renderFrame await state.renderAt(timeTicks, params, signal). In the renderer sample absolute time, restoring every animated property on every seek. Forward inspectRegion and dispose. No independent clock, browser autoplay or elapsed frame counter. Apply grade and grain inside the Comp after staging. No intermediate video is required.

## Camera and masks

Use a common centered plate origin. In this example x and y are fractions of frame width and height, with positive Y down. Sample one move, then derive each layer's displacement. For an orthographic stage with front-facing planes:

```js
const cameraPose = sampleMove(tick, move)
for (const {root, depth, base} of plates) {
  const offset = placePlate(cameraPose, depth)
  root.position.set(base.x + offset.x * width, base.y - offset.y * height, base.z)
  root.scale.copy(base.scale).multiplyScalar(offset.scale)
}
```

Keep immutable copies of base transforms. Try depth 0.25 for distant skyline, 1 for evidence and 1.6 for foreground. A push from 1 to 1.2 should uncover depth without distorting faces. For actual perspective place planes at physical depths and move the camera once. Applying both systems doubles parallax. Use sampleMove for isolated eased moves. For uninterrupted drift span the hand-off with a single move or use a curve with matched nonzero endpoint velocities.

`samplePass(tick, {start,end,direction:"left",bleed:0.12})` returns a normalized seam and incoming interval [left,right]. Draw both worlds at the same source tick. Clip the incoming group at that interval with a canvas clip or shader mask. Position the opaque edge at seam × viewport width. Bleed must clear the cover's half-width at both ends. Inspect the exact world swap before adding motion blur.

## Type and finish

```js
const lineAt = compileLine([
  {text:"Dấu", start:12000, end:38000},
  {text:"mực", start:42000, end:66000}
], 1, "vi")
```

Compile once per line at mount. Pass actual word cues and a zero-based accent index. Index repeated words by position. The example requires Intl.Segmenter. Verify support in both runtimes before using it. On hosts without it, supply a precomputed graphemes array for every word at authoring time, e.g. {text:"mực", graphemes:["m","ự","c"], start:42000, end:66000}. This path never constructs a segmenter. Keep the original spacing and punctuation when positioning each run. Premeasure full words to prevent recentering as characters appear. Hide the whole line when its plate leaves. Keep one red word per emphasis line and reserve smaller neutral labels for dates. Check Vietnamese diacritics using the actual licensed font. Place the text beneath foreground occluders or project it onto the document.

Use subdued color, warm paper whites, lifted shadow detail and a subtle vignette. Apply restrained seeded dust, fine grain and occasional vertical scratches in screen space. Derive the seed from film ID and floor(tick × fps / ticksPerSecond). Cache small noise tiles at mount. Keep the treatment consistent across joins, preserve legibility and avoid per-frame allocation of full-size images. Check at output resolution and on a small display.
