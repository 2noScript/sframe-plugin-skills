---
name: sframe-photo-to-chibi
description: "Extract likeness for a volumetric 2.5D or 3D Chibi character or explicitly requested Expression × Pose RGBA PNG dataset (`EXPORT_DATASET`) for SFrame Comps."
---

For a film, resolve `sframe skills path sframe-film --json` and follow its face identity and Film integration guides before using any example. Match the requested face first. Rebuild actor-specific contours and features in the Comp when sample helpers cannot express them. Compare neutral face crops with the references before generating poses or datasets.

When delivering a Comp, read the system `comp` skill via `sframe skills path comp --json`. Start with `sframe comp init` and keep its Clip API 1 HTML, pinned SDK and stylesheet. Export `SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })` as the default module definition. Keep each placement’s state in the return value of `mount`. Drive `renderFrame({ state, timeTicks, params })` from source time. Run `sframe fingerprint <directory>` and `sframe validate-comp <directory> --json` before preview.

# Photo to Three.js Chibi Character & Dataset (`sframe-photo-to-chibi`)

For a Chibi film or character preview, capture facial landmarks, profile, depth, silhouette, wardrobe and hair volume. Mark unseen angles as inferred. Resolve the enabled `sframe-chibi-story` skill and follow its hybrid animation and volume guides. Supply actor-specific sections and a dress callback, then compare front and profile. Do not project the portrait onto a plane. If that skill is disabled, use the system Film contract and a custom volumetric model.

## Optional flat asset exports

Use the following stages only for an explicit sticker, PNG dataset or hybrid puppet request. The following pixel coordinates describe flat exports only.

## AI Trigger Levels (Stages 1 → 4)

| Trigger | Fires When | Output |
| --- | --- | --- |
| **1. `ANALYZE_PHOTO`** | User supplies a photo/image | `photo-traits.json` (`face`, `skin_hex`, `hair_style`, `hair_hex`, `glasses`, `outfit_type`, `outfit_hex`, `accessories`, `signature_feature`) |
| **2A. `EXPORT_CODE_RIG`** | Flat procedural sticker requested (zero external image assets) | `createPhotoChibiTexture(traits, opts)` -> `createThreeStandee()` (`PlaneGeometry` + `castShadow = true`) |
| **2B. `EXPORT_PNG_SPRITE`** | Single AI-illustrated PNG sprite requested (`image-generator`) | Transparent RGBA PNG via `references/cutout_sticker.py` + `createPngStandeeWithOverlay()` |
| **2C. `EXPORT_DATASET`** | Full combined `9 × 7` expression × pose dataset | Programmatic `63` RGBA PNGs + `dataset.json` + `createDatasetStandee()` |
| **2D. `EXPORT_LAYERED_DATASET`** | Universal 3-layer chibi dataset (`base/` + `eyes/` + `mouths/`) | `7` base + `9` eyes + `8` mouths RGBA PNGs + `dataset.json` + `createLayeredStandee()` |
| **3. `HANDOFF`** | Ready for Comp integration | `character-bible.json` character entry + Three.js standee snippet |

---

### Trigger 1 — Extract Photo Traits (`ANALYZE_PHOTO`)

Record facial geometry separately in the character bible. The palette and wardrobe fields below cannot establish likeness. Use the same actor-specific anchors for every expression and mouth layer.

Inspect the photo and emit `photo-traits.json` conforming to `references/photo-traits.schema.json`:
- Required `face` geometry in 512×640 Canvas coordinates relative to (256,358). Trace individual SVG paths for contour, hairline and nose. Set eyes and mouth anchors with x, y and scale. Eye centers are ±42 local units from the eye anchor. Draw brows in eye-local coordinates around y=−76 with the eye line at −52. Set eye_height (vertical radius), eye_tilt (radians) and lip_curve (local quadratic control y). Use the dataset HTML only for syntax. Trace the actual reference for every actor. Compare neutral, talking and blinking frames before batch export. For features the simple renderer cannot capture, draw custom shapes rather than substituting the nearest stock face.
- `skin_hex`, `hair_style` (`"short_spiky" | "bob" | "bun" | "flaps" | "long_wavy" | "curly"`), `hair_hex`
- `glasses` (`true | false`), `outfit_type` (`"shirt" | "aodai" | "hoodie" | "suit" | "tunic"`), `outfit_hex`, `accessories` (`string[]`), `signature_feature`.

---

### Trigger 2A & 2B — Single Standee (`EXPORT_CODE_RIG` / `EXPORT_PNG_SPRITE`)

- **Code Rig**: `createPhotoChibiTexture` + `createThreeStandee` (`references/three-chibi-standee.js`) draws a `512×640` `THREE.CanvasTexture` with `#fdf2df` die-cut rim and `#3b2a26` dark outline.
- **PNG Sprite**: Generate front-facing chibi on `#00FF00`, run `python3 references/cutout_sticker.py input.png output.png --border 14`, preload via `<img id="sticker-img" hidden>` in `index.html`, and draw onto `THREE.CanvasTexture` in synchronous `mount()` (QuickJS worker-safe; avoid `async mount` + `TextureLoader.loadAsync`).

---

### Trigger 2C — Full Chibi Expression × Pose Dataset (`EXPORT_DATASET`)

Standard **9 × 7 Dataset Matrix** (`63` states):
- **9 Expressions**: `neutral`, `happy`, `speaking_open`, `shock`, `panic`, `smug`, `annoyed`, `blush`, `sad`
- **7 Poses**: `idle`, `wave`, `point`, `hands_up`, `hips`, `think`, `run`

Two dataset generation paths:
1. **Primary — Code-Based Dataset (`references/export-dataset.html` + `references/export-dataset.mjs`)**: Takes `photo-traits.json` and programmatically renders all **`9 × 7 = 63` transparent RGBA PNG sprites** + **`dataset.json`** directly in code (`renderDatasetFromTraits(traits)`). 100% deterministic, pixel-aligned, zero grid drift.
2. **Optional Mode B — AI-Illustrated Grid/Batch Dataset (`references/cutout_sticker.py --grid`)**: Generate consistent multi-expression or multi-pose sprite sheets on `#00FF00` chroma from the base chibi PNG, then slice, chroma-key, sticker-rim (`#fdf2df`), and emit `dataset.json`:
   ```sh
   python3 references/cutout_sticker.py sheet.png --grid 3 3 \
     --labels "neutral_idle,happy_wave,speaking_open_point,shock_hands_up,panic_hands_up,smug_hips,annoyed_hips,blush_idle,sad_think" \
     --dataset-out ./dataset --border 14
   ```

For Three.js playback, preload the dataset `<img>` tags and use `createDatasetStandee(spriteMap, width, height)` (`references/three-chibi-standee.js`) to swap `(expression, pose)` deterministically in `renderFrame({ state, timeTicks, params })`.

---

### Trigger 2D — Universal 3-Layer Chibi Dataset (`EXPORT_LAYERED_DATASET`)

For maximum combinatorial flexibility (independent pose, blink, and lip-sync without multiplying files), export the **3-layer dataset** via `renderLayeredDatasetFromTraits(traits)` (`references/export-dataset.mjs` / `references/export-dataset.html`):
- `base/` (`7` poses, blank head without eyes/mouth): `idle`, `wave`, `point`, `hands_up`, `hips`, `think`, `run`.
- `eyes/` (`9` states): `open_neutral`, `happy_arc`, `shock_wide`, `panic_wavy`, `smug_half`, `annoyed_glare`, `sad_droop`, `blink_half`, `blink_closed`.
- `mouths/` (`8` visemes/emotions): `closed`, `half`, `open_wide`, `round_u`, `grin`, `pout`, `wavy_panic`, `frown`.
- `dataset.json` `layers` manifest + runtime Three.js playback via `createLayeredStandee(layerMaps, width, height)` (`z = 0` base, `z = 0.004` eyes, `z = 0.008` mouth; deterministic `setPose()`, `setEyes()` for 3.2s blink cycle, and `setMouth()` for 8 Hz lip-sync).

---

### Trigger 3 — Handoff (`HANDOFF`)

Emit the locked `character-bible.json` entry (resolve `sframe skills path sframe-film --json` and follow its `references/character-bible.md`) and Three.js standee setup snippet (with `dispose({ state })`) for `sframe-halfway-animated`:
- Every standee (`createThreeStandee`, `createDatasetStandee`, `createLayeredStandee`) exposes `setMoodTint(hex)` to match ambient lighting across day, twilight, night, rain, and warm indoor sets.
- Use `mountInEnvironment(standee, env, anchorName = "center")` from `references/three-chibi-standee.js` to position the standee at `env.stageAnchors[anchorName]` and apply `env.lightingTint` in one call.
