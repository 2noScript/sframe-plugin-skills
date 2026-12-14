# Choose a Comp template

Browse the [template gallery](template-gallery.md) to compare styles visually. Every Comp and caption template has a unique three-digit catalog ID, including any leading zero. Use the exact ID from the user's request or the Library's **Copy ID** action to find the guide in the [catalog](https://github.com/2noScript/sframe-plugin-comp/blob/main/catalog.json). You can also look up a template by folder name or exact display name. If a name is unknown or ambiguous, show the matching IDs and ask which one they mean. When the user delegates the choice, select the closest fit and state its ID.

Run these commands from the project root. The first lists visual templates from enabled Comp plugins. A project with an older pinned skill catalog may also expose legacy entries. The second returns the selected template's description, techniques and absolute `guide` path. Open that file before authoring. For a duplicate ID, specify its source with `--pack <plugin-id>`. For caption styles, use `sframe captions templates`.

```sh
sframe comp templates --json
sframe comp templates 009 --json
```

Use the whole catalog when answering which templates are available. Count visual entries and the entries in the `captions` category separately. When recommending a template, name its ID and the visual traits that distinguish it. If its guide has a landscape preview section, use that section to describe how the style looks on a 16:9 canvas.

## Author from a guide

The catalog includes the 143 LumReels English style guides. Each guide sits in a folder named after its template. For example, [3-Color Risograph Poster](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/3-color-risograph-poster/guidance.md) describes a paper grain, offset ink, layout and motion. Use the [SFrame authoring workflow for style guides](comp-style-guides.md) to turn the chosen design into the project's own `index.html`, `style.css` and `animation.js`.

The user chooses the frame ratio and size. Guide layout measurements describe the reference scene. Adapt them to the user's frame and confirm that text and action fit. The template metadata does not set an aspect ratio.

## Caption templates

Choose a caption style independently of the Comp's main visual template. Each folder under the caption pack’s `temps/` contains one `guidance.md` and its `thumb.webp`. The guide covers typography, placement, cue timing, motion and the inputs it requires. Compare the [subtitle thumbnails](https://github.com/2noScript/sframe-plugin-captions/blob/main/GALLERY.md) or use `sframe captions templates --json` to list the installed styles. The cue timings come from the edited audio or supplied transcript.

| Template | Distinctive look | Use |
| --- | --- | --- |
| [150 · Clean Captions](https://github.com/2noScript/sframe-plugin-captions/blob/main/temps/captions-clean/guidance.md) | Warm white text on a plain dark plate. | Stable documentary captions for spoken phrases. |
| [151 · Word Highlight Captions](https://github.com/2noScript/sframe-plugin-captions/blob/main/temps/captions-highlight/guidance.md) | Bold text with a yellow chip on the current word. | Fast narration with reliable word timings. |
| [152 · Speaker Captions](https://github.com/2noScript/sframe-plugin-captions/blob/main/temps/captions-speaker/guidance.md) | Left panel with a speaker name and matching accent bar. | Dialogue with several speakers. |

Use the guide's palette, font and layout defaults unless the user supplies an override. The frame ratio stays a project choice, so each guide expresses sizing and placement relative to the selected frame.

The gallery also contains 100 subtitle styles organized into ten collections. Use the collection name when you want to narrow the choice:

| Collection | Use |
| --- | --- |
| [`documentary`](https://github.com/2noScript/sframe-plugin-captions/blob/main/GALLERY.md#documentary) | Historical records, witness statements and factual narration. |
| [`cinema`](https://github.com/2noScript/sframe-plugin-captions/blob/main/GALLERY.md#cinema) | Film-style mattes, intertitles and restrained transitions. |
| [`editorial`](https://github.com/2noScript/sframe-plugin-captions/blob/main/GALLERY.md#editorial) | Print-inspired layouts, quotes and bilingual columns. |
| [`social`](https://github.com/2noScript/sframe-plugin-captions/blob/main/GALLERY.md#social) | Short clips with punchy plates, stickers and callouts. |
| [`word-timed`](https://github.com/2noScript/sframe-plugin-captions/blob/main/GALLERY.md#word-timed) | Aligned highlights, lyric cues and progress markers. |
| [`dialogue`](https://github.com/2noScript/sframe-plugin-captions/blob/main/GALLERY.md#dialogue) | Speaker labels, direction and conversational layouts. |
| [`learning`](https://github.com/2noScript/sframe-plugin-captions/blob/main/GALLERY.md#learning) | Definitions, formulas, annotations and step labels. |
| [`accessible`](https://github.com/2noScript/sframe-plugin-captions/blob/main/GALLERY.md#accessible) | High contrast, large text, low motion and sound descriptions. |
| [`retro`](https://github.com/2noScript/sframe-plugin-captions/blob/main/GALLERY.md#retro) | Teletext, film tickets and analog broadcast styles. |
| [`motion`](https://github.com/2noScript/sframe-plugin-captions/blob/main/GALLERY.md#motion) | Short, tick-driven reveals for plates and accents. |

```sh
sframe captions templates --json | jq '.result.templates | map(select(.collection == "word-timed"))'
```

For subtitles the user wants to edit independently on the Timeline, use the [Editor caption workflow](../../sframe-edit/SKILL.md).

## Comp previews and worked examples

Every visual Comp template includes a seekable sample of at most six seconds under `preview/`. Use the sample to see the style in motion and read its guide for the full production direction. These worked examples cover several rendering approaches.

| Template ID and guide | Display name | Choose for | Renderer and dependencies |
| --- | --- | --- | --- |
| [012](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/ink-wash-quote/guidance.md#xem-thử-mẫu-012-ở-169) | Ink-wash quote | A quiet quotation told through ink strokes and a traveler crossing a landscape | WebGL shader for the mist, SVG and DOM |
| [014](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/low-poly-3d-night-city-drone/guidance.md#xem-trước-mẫu-comp-169) | Low-poly 3D night-city drone | A night city flythrough that identifies a place and traces routes to nearby destinations | Three.js CDN, route diagram in SVG, and DOM labels |
| [020](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/top-down-wooden-table-with-milk-foam-art/guidance.md#xem-thử-mẫu-020-ở-169) | Top-down wooden table with milk-foam art | A tabletop process with a hero drink, visible handcraft and a product pairing | Canvas 2D wood grain, SVG and DOM |
| [062](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/3-color-risograph-poster/guidance.md#xem-thử-mẫu-062-ở-169) | 3-color risograph poster | A motion poster with visible halftone dots, offset ink and a spinning record | SVG and DOM, Canvas 2D paper grain, and WebGL halftone shader |
| [145](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/motion-title/guidance.md) | Motion Title | An opening, intertitle or chapter card built around one short message | DOM and CSS, no vendor files |
| [146](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/popup-2d/guidance.md) | Papercraft Popup 2D | Printed cutouts, layered landscapes, illustrations and paper motion graphics | Canvas 2D and PaperKit CDN |
| [147](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/popup-3d/guidance.md) | Papercraft Popup 3D | A layered paper diorama with folds, camera depth or character movement | Three.js and PaperKit CDN |
| [148](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/structures/guidance.md) | Papercraft Structures | Sets or props made from visible cards, slotted crosses and folded volumes | Three.js and PaperKit CDN |
| [149](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/papercraft-sports/guidance.md) | Papercraft Sports | Layered venues, jointed players and action driven by contact | Three.js and PaperKit CDN |
| [253](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/watercolor-storybook-village/guidance.md) | Watercolor Storybook Village | An illustrated village introduction with expressive objects and a musical crowd | SVG, DOM captions, and a paused GSAP CDN timeline |

## Deliver the template as a Comp

Use `sframe comp init --template 074 --json` inside the project to copy the authored Comp for template `074`. Use the exact catalog ID and retain leading zeros. An optional positional argument sets the new clip's ID, for example `sframe comp init intro --template 074 --json`. Edit the files at `result.package` to adapt the sample to the brief.

Every finished output authored from this catalog is a [Comp Clip](comp-clips.md) under `<project>/clips/comp/<clip-id>/`. Give it `index.html`, `style.css`, and `animation.js`. Declare `data-clip-kind="comp"`, the clip name, the requested duration in `data-clip-duration-ms`, and the fingerprint in the HTML template. Export `mount` from the animation module and derive every visual frame from its local source ticks.

Load third-party JavaScript from versioned CDN URLs with integrity throughout the dependency graph. Compose for the project's actual frame size. For Canvas, update the drawing dimensions and framing together. For Three.js, update the canvas, renderer, and camera projection together.

For a new film, use [sframe-story](../../sframe-story/SKILL.md) to plan the shots and continuity before authoring the Comp. For a folded-paper film, follow the [Papercraft production guide](papercraft.md). After authoring, run `sframe fingerprint` and `sframe validate-comp` on the package. Register it in the project's Library and place it on the Timeline when requested. Run the [Preview and worker checks](comp-clips.md#acceptance-checks) on the actual Comp before handoff.

## Maintain a template

Put each template under `temps/<template-name>/` in its Comp or Captions plugin repository. Each folder contains a `guidance.md` with the complete definition and a `thumb.webp` showing the style. Include a `preview/` Comp package in every visual template. Add the template ID, name, purpose, directory and techniques to the plugin’s root `catalog.json`. Record directories relative to that root, for example `temps/popup-3d`.

Assign the next three-digit ID that is unused in the plugin’s catalog. Use that ID as a string in both the catalog key and the guide front matter. Preserve existing IDs so prompts still refer to the same designs.

Use the [template preview workflow](template-previews.md) to build a scene from the guide, review it at multiple times and capture its Library image. Save `thumb.webp` at 640 × 360 (16:9) for both Comp and caption templates. For captions, preserve the full frame and show a short, readable text sample with the guide's placement, colors, typography and backing. Make the sample legible at the Library card size; do not crop the thumbnail to a corner of the scene. The actual Comp gets its frame size and duration from the user or project. Update the plugin’s gallery and manifest version before publishing the new entry.

Declare the [browser technologies and libraries](comp-style-guides.md#read-the-technique-list) used by the style in `technique`. A tag describes a rendering dependency or capability. The built Comp declares and loads its own library files through the Comp contract.

Keep the style's sample code, values and presets in the relevant section of its guide. Record the CDN URL, version and integrity declaration for each third-party library the sample uses. Shared paper design and motion rules live in the [Papercraft guide](papercraft.md).

Write guidance around the content the template fits, required and optional inputs, visual choices, framing, timed beats, movement, runtime implementation, audio, longer scenes, mistakes to avoid, and frame review. Treat example dimensions and timing as sample values. Keep visual rules measurable, such as a safe margin, a duration, or what must be visible at a sampled tick.

2noScript maintains the SFrame catalog and authoring adaptations. The LumReels guides are matched by ID from commit `a400f553cd34e1c8bbdc6abc31ce76f276b069d0`. The Library uses new landscape thumbnails captured from scenes composed for SFrame. The original MIT notice is retained. [Original thumbnails](https://github.com/2noScript/lumreels/tree/a400f553cd34e1c8bbdc6abc31ce76f276b069d0/templates/thumbs) · [License and attribution](https://github.com/2noScript/sframe-plugin-comp/blob/main/LICENSE)
