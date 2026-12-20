---
name: sframe-scene-builder
description: "Build chibi-matched 3D surrounding environments and diorama sets in Three.js (three@0.185.0) for any arbitrary scene or preset, tailored for 2D/3D chibi characters (sframe-photo-to-chibi, sframe-chibi-story, sframe-halfway-animated)."
---

When delivering a Comp, read the system `comp` skill via `sframe skills path comp --json`. Start with `sframe comp init` and keep its Clip API 1 HTML, pinned SDK and stylesheet. Export `SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })` as the default module definition. Keep each placement’s state in the return value of `mount`. Drive `renderFrame({ state, timeTicks, params })` from source time. Run `sframe fingerprint <directory>` and `sframe validate-comp <directory> --json` before preview.

# Chibi-Matched 3D Scene Builder (`sframe-scene-builder`)

Use this skill to design and build **chibi-proportioned 3D surrounding environments and miniature diorama sets** (`three@0.185.0`) for **any arbitrary scene** (cafés, beaches, rooftops, snowy forests, shrines, sci-fi labs, classrooms, streets, etc.) tailored for 2D/3D chibi standees and puppets (`sframe-photo-to-chibi`, `sframe-chibi-story`, `sframe-halfway-animated`).

Every set enforces:
- **Unrestricted scene composition** via `"custom"` mode or optional named presets
- **Miniature diorama scale** matched to ~`1.5–1.9m` chibi standees at `y = 0`
- **Storybook matte / cel-shaded materials** (`roughness: 0.78–0.94`, `metalness: 0.0–0.08`)
- **Rounded chunky props & modular procedural blocks**
- **Grounded shadows** (`receiveShadow = true` ground planes; `castShadow = true` key props)
- **Deterministic `timeTicks` atmosphere particles** (`dust`, `rain`, `fireflies`, `petals`, `snow`) and clean `dispose({ state })`.

## AI Trigger Levels (Stages 1 -> 3)

| Trigger | Fires When | Output |
| --- | --- | --- |
| **1. `ANALYZE_SCENE_REF`** | User gives a text prompt or reference photo of any location | `scene-spec.json` conforming to `references/scene-spec.schema.json` |
| **2. `BUILD_3D_SET`** | Ready to construct the 3D environment in Three.js | Modular Three.js set via `references/scene-presets.js` (`createChibiEnvironment`, modular blocks, `updateEnvironmentAtmosphere`, `dispose`) |
| **3. `STAGE_AND_HANDOFF`** | Characters and camera are ready to be placed | `stageAnchors` (`left`, `center`, `right`, `mid_back`, `foreground`) at `y = 0` + handoff to `sframe-director-cinematography` |

---

### Trigger 1 — Extract Scene Spec (`ANALYZE_SCENE_REF`)

From a text description or real reference photo, emit `scene-spec.json` conforming to `references/scene-spec.schema.json`:
- `scene_type` (optional): `"custom"` (or omit) for any arbitrary scene, or a convenience preset (`"classroom"`, `"twilight_street"`, `"village_market"`, `"river_night"`, `"cozy_room"`, `"wedding_dream"`).
- `time_of_day`: `"morning" | "afternoon" | "golden_hour" | "twilight" | "night"`
- `chibi_style`: `"papercraft_diorama" | "cel_street" | "storybook_village"`
- `ground_style`: `"planks" | "cobble" | "tile" | "grass" | "sand" | "snow" | "paper"`
- `backdrop_type`: `"indoor_wall" | "open_sky" | "city_horizon" | "forest_hills" | "waterfront" | "rooftop_sky" | "none"`
- `palette`: `{ "sky_top", "sky_bottom", "ground", "wall", "accent", "key_light", "hemi_sky", "hemi_ground", "rim_light" }` (6-digit hex strings)
- `lighting_mood`: `{ "key_intensity", "hemi_intensity", "fog_density", "sunbeam_opacity" }`
- `props`: array of prop names (`"tree"`, `"pine_tree"`, `"cloud"`, `"potted_plant"`, `"lantern"`, `"window"`, `"sunbeam"`, `"desk"`, `"table"`, `"bench"`, `"umbrella"`, `"snowman"`, `"signboard"`, `"sofa"`, `"bookshelf"`, `"door"`, `"streetlamp"`, `"fence"`, `"car_chibi"`, `"bridge"`) or `{ type, pos: [x, y, z], rotY, scale, color }` objects, plus **`sticker_prop`** (`{ type: "sticker_prop", imgId | canvas | image, width, height, pos, rotY, rimColor }`) to turn any 2D `<img>` or `Canvas2D` asset into a shadow-casting paper-cutout 3D prop for any theme (sci-fi, café, village, modern city, fantasy, slice-of-life).
- `atmosphere`: `{ "type": "none" | "dust" | "rain" | "fireflies" | "petals" | "snow", "count": 0..200, "speed": 0.1..5.0 }`
- `use_paperkit_textures`: boolean (adds procedural paper-grain, wood-plank, cobble, or organic ground textures).

---

### Trigger 2 — Build 3D Set (`BUILD_3D_SET`)

Import `references/scene-presets.js` alongside `three@0.185.0` (never set `renderer.outputColorSpace` in SFrame QuickJS worker).

#### Custom / Arbitrary Scene Example (e.g., Snowy Pine Forest or Beach Café)
```js
import * as THREE from 'three';
import {
  createChibiEnvironment,
  updateEnvironmentAtmosphere,
} from './scene-presets.js';

const env = createChibiEnvironment(scene, {
  scene_type: 'custom',
  time_of_day: 'golden_hour',
  chibi_style: 'storybook_village',
  ground_style: 'snow',
  backdrop_type: 'forest_hills',
  palette: {
    sky_top: '#7bb4e3',
    sky_bottom: '#ffe3c2',
    ground: '#f3f7fc',
    wall: '#c7d8ea',
    accent: '#e05a47',
  },
  props: [
    { type: 'pine_tree', pos: [-2.4, 0, -2.2], scale: 1.2 },
    { type: 'pine_tree', pos: [2.5, 0, -2.4], scale: 1.05 },
    { type: 'snowman', pos: [-1.4, 0, -0.9], color: '#e05a47' },
    { type: 'bench', pos: [1.5, 0, -1.1], rotY: -0.3 },
    { type: 'lantern', pos: [0.9, 1.4, -1.2] },
  ],
  atmosphere: { type: 'snow', count: 70, speed: 0.7 },
});
```

#### Modular Procedural Building Blocks
For bespoke compositions, `references/scene-presets.js` also exports the 5 modular building blocks directly:
- `buildChibiGround(root, tracker, spec, palette)`
- `buildChibiBackdrop(root, tracker, spec, palette)`
- `buildChibiProp(root, tracker, propSpec, palette)`
- `buildChibiLighting(root, palette, mood)`
- `buildChibiAtmosphere(root, tracker, atmoCfg, accentHex)`

In `renderFrame({ state, timeTicks, params })`, drive atmosphere deterministically via `updateEnvironmentAtmosphere(env, timeTicks / 120000)` (never `Date.now()` or `requestAnimationFrame`), and clean up with `env.dispose()`.

---

### Trigger 3 — Stage & Handoff (`STAGE_AND_HANDOFF`)

`createChibiEnvironment(scene, spec)` returns `env.lightingTint` (a matching mood hex color such as `#ffffff` day, `#d6c8f0` twilight/sunset, `#9eb4e0` night, `#b8c9de` rain, `#ffe6cf` warm indoor/wedding) and `env.stageAnchors`:
- `left`: `[-0.85, 0, 0.2]`
- `center`: `[0, 0, 0]`
- `right`: `[0.85, 0, 0.2]`
- `mid_back`: `[0, 0, -1.15]`
- `foreground`: `[0, 0, 1.15]`
- `behind_desk`: `[-1.65, 0, -1.35]`
- `behind_counter`: `[0, 0, -1.35]`
- `on_boat`: `[0, 0.18, -2.1]`
- `on_bed`: `[1.65, 0.46, -1.45]`

Mount characters directly with `mountInEnvironment(standee, env, anchorName)` from `sframe-photo-to-chibi` (which positions the standee at `env.stageAnchors[anchorName]` and applies `env.lightingTint`), verify `castShadow = true`, and hand off the camera framing and beat sheet to `sframe-director-cinematography`.
