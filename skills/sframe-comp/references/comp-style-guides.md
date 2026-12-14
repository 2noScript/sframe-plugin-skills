# Turn a style guide into an SFrame Comp

Use this workflow for any entry in the [template catalog](comp-templates.md). Comp and Captions templates each live under `temps/` in their respective plugins. Each named folder has a `guidance.md` with the visual and technical recipe and a `thumb.webp` for comparison in the [gallery](template-gallery.md). Deliver every finished result as an [SFrame Comp package](comp-templates.md#deliver-the-template-as-a-comp). Use the guide to author HTML, CSS, JavaScript, and assets for the requested subject inside that package. Some guides include source examples in the implementation section.

## Resolve the requested style

1. Find the exact entry by template ID, folder name, or display name in either language. Use the [CLI catalog lookup](comp-templates.md) to locate it. If the user says “use template 009,” open the guide for `009`.
2. Read the selected `guidance.md` and the [SFrame Comp contract](comp-clips.md). The guide sets the visual style. SFrame defines package layout, timing, resources, and runtime APIs.
3. Use the user's brief as the source for content, language, aspect ratio, duration, and audio. Template examples illustrate the input format. Use the guide's content slots to decide what the scene needs and the supplied facts to populate them.

## Translate the guide into production decisions

| Guide section | Use in SFrame |
| --- | --- |
| Intent and suitable content | Identify the opening hook and what the viewer should understand by the last beat. |
| Content slots | Extract the required facts, text, subjects or data. Keep optional slots only when useful to the brief. Add per-placement values through the Comp's supported params when needed. |
| Visual style and layout | Specify palette, texture, typography, composition, layers and margins at the actual project frame size. Recompose the scene when changing aspect ratio. |
| Timeline and motion | Map the beats to the requested duration. Work in local source ticks and derive the visible state at each tick. Use the template's example duration as a pacing reference. |
| Code and sound | Choose the renderer and assemble the scene in the three Comp source files. Add voice, foley and music as timed SFrame audio cues or separate Timeline clips when they need separate editing. |
| Longer content and self-check | Plan additional shots with their own actions and transitions. Carry a visual or sound cue across adjacent shots and inspect frames around each seam. |

## Author in SFrame

| Guide convention | SFrame implementation |
| --- | --- |
| `scene/index.html` or a standalone page | Use `clips/comp/<clip-id>/index.html` with one `<template data-clip-kind="comp">`, a name, positive `data-clip-duration-ms`, and the stamped fingerprint. |
| Standalone styles or global DOM selectors | Use `style.css` with selectors scoped to the clip's own elements. Initialize DOM through the `root` passed to `mount`. |
| `VideoScene.define`, setup, `render(t)` | Put setup in `mount(root, { ticksPerSecond })` in `animation.js`. Return `renderFrame({ timeTicks, params })` and `dispose()` as needed. Convert to seconds with `timeTicks / ticksPerSecond` at the renderer boundary. |
| `VideoScene.fontsReady` or engine-managed font lists | Follow [Comp font guidance](#fonts-in-comp) and verify actual font use in both Preview and the worker. |
| Browser runtime, library imports, or `AUTHORING` references | Follow the [SFrame graphics guide](comp-graphics.md). Declare third-party JavaScript from a versioned HTTPS CDN and provide integrity for the entire import graph. Keep scene-owned assets inside the Comp. |
| Runtime clock, graphics state, and physics | Sample by source time. Seed procedural assets and reconstruct state from ticks, a baked trajectory or checkpoints. Keep one isolated instance per clip placement. |
| Narration, sound effects, music | Use [SFrame media workflows](../../sframe-media/SKILL.md) for assets and the [Comp audio contract](comp-clips.md#place-media) for cue timing. |

## Read the technique list

`technique` declares the browser technologies and libraries required when a Comp uses this template. Assign every listed technique to a visible layer before writing the Comp. Each library must be imported and used to produce part of the rendered scene, and each browser API must draw or update its assigned layer. An unused import, an empty canvas, or a different renderer does not satisfy the requirement. This contract applies to project Comps and the template's Library preview. Keep the catalog tags synchronized with the guide.

| Tag | Meaning | Example role |
| --- | --- | --- |
| `dom` | HTML and CSS | Headline, captions, and layout |
| `svg` | Browser SVG | Scalable outlines, diagrams, and charts |
| `canvas2d` | Canvas 2D API | Painted layers, procedural grain, and particles |
| `webgl-shader` | WebGL shader rendering | A pixel effect such as halftone, distortion, or ink separation |
| `three` | Three.js library | A 3D scene, camera, materials, and lights |
| `papercraft` | PaperKit from the pinned CDN revision | Paper geometry, folds, and printed textures |

Browser APIs such as Canvas 2D do not require an external library. For a library tag, select a specific supported distribution and use the Comp dependency contract for the actual import. Confirm the rendering features in SFrame Preview and the capture worker. Report an unsupported feature with the selected template ID and renderer when it cannot be made to work within the requested style.

For `[three, webgl-shader, dom]`, render the 3D scene with Three.js, run a shader that visibly affects the scene, and render elements such as titles or captions in HTML. Check each layer at the ticks where the guide says it should be visible.

For example, [009, Green Terminal Board](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/green-terminal-board-compound-interest/guidance.md) calls for a title, values, a baseline and a closing comparison. For a SFrame Comp, put the markup in `index.html`, the board and type styles in `style.css`, and the count-up and SVG path reveal in `animation.js`. Build the numbers from the user's data and drive both the path and counter from the same source tick. Use the requested project size and duration.

## Fonts in Comp

Google Fonts pages are useful for choosing a typeface. The Google Fonts CSS endpoint uses a remote stylesheet to load font files. SFrame Preview restricts external stylesheet and font requests. The worker's HTTPS dependency loader is for declared JavaScript modules. A direct Google Fonts stylesheet link, a CSS `@import`, or a remote `@font-face` URL is outside the Comp font loading contract. [Google Fonts CSS API](https://developers.google.com/fonts/docs/css2)

To evaluate a face, include the exact licensed font file in the Comp and declare its relative URL in `@font-face`. Match the declared weight to the file, verify Vietnamese glyphs when needed, and wait for the font before measuring or drawing. Check both Preview and the worker using a sample whose dimensions distinguish the intended font from the default face. In a Comp probe using Be Vietnam Pro SemiBold in `style.css`, WebView used the face after `document.fonts.ready` while the worker still used the default face for Canvas text. The standalone worker probe using the same local file succeeded.

The named fonts in the caption guides serve as visual references until the actual Comp passes that check. If a requested exact face fails in either renderer, report the mismatch. Use an explicitly chosen, verified type treatment for delivery when the user delegates typography.

## Combine a visual template with subtitles

Read the chosen [caption template](comp-templates.md#caption-templates) alongside the visual guide. Keep the subtitle styling in the Comp's CSS and the cue text and timing in its own source data. Convert source timings to local Comp ticks once. When timed lines come from Timeline coordinates, account for the placement offset and source in-point before using them in the Comp.

At frame time use the interval `startTicks <= timeTicks && timeTicks < endTicks`. Clear captions during gaps. Keep word timings and speaker IDs when the source provides them and the template uses them. Preview the same cue after forward playback and a direct or backward seek. Caption placement must respect the final ratio and preserve important graphics, faces, and actions from the visual template.

## Deliver the Comp

Run `sframe fingerprint` and `sframe validate-comp` on the new package, then follow the [actual-scene acceptance checks](comp-clips.md#acceptance-checks). Compare the opening, key action, transition frames, and last visible frame at matching ticks. Check backward seek and any audio cue alignment. Report the selected template ID and the Comp location so the user can find it again.
