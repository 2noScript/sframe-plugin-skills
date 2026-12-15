---
name: sframe-photo-to-chibi
description: "Convert a real photo into a Three.js + HTML/CSS/JS-ready chibi character for SFrame Comps, supporting both procedural Code Rig `THREE.CanvasTexture` and transparent RGBA PNG sprites with a dynamic mouth/blink overlay."
---

# Photo to Three.js Chibi Character (`sframe-photo-to-chibi`)

Use this skill when the user provides a portrait or reference photo and wants to turn that person into an animatable 3D paper-cutout chibi character for `sframe-chibi-story` or `sframe-halfway-animated`.

## AI Trigger Levels (Stages 1 → 3)

| Trigger | Fires When | Output |
| --- | --- | --- |
| **1. `ANALYZE_PHOTO`** | User supplies a photo/image | `photo-traits.json` (`skin_hex`, `hair_style`, `hair_hex`, `glasses`, `outfit_type`, `outfit_hex`, `accessories`, `signature_feature`) |
| **2A. `EXPORT_CODE_RIG`** | Procedural 2D/3D rig requested (zero external image assets) | `createPhotoChibiTexture(traits, opts)` -> `createThreeStandee()` (`PlaneGeometry` + `castShadow = true`) |
| **2B. `EXPORT_PNG_SPRITE`** | AI-illustrated PNG sprite requested (`image-generator`) | Transparent RGBA PNG via `references/cutout_sticker.py` + `createPngStandeeWithOverlay()` |
| **3. `HANDOFF`** | Ready for Comp integration | `character-bible.json` character entry + Three.js standee snippet |

---

### Trigger 1 — Extract Photo Traits (`ANALYZE_PHOTO`)

Inspect the photo and emit `photo-traits.json` conforming to `references/photo-traits.schema.json`:
- `skin_hex` (sampled or stylized chibi tone, e.g. `"#ece7f0"` or warm `"#f6d4b8"`), `hair_style` (`"short_spiky" | "bob" | "bun" | "flaps" | "long_wavy" | "curly"`), `hair_hex`
- `glasses` (`true | false`), `outfit_type` (`"shirt" | "aodai" | "hoodie" | "suit" | "tunic"`), `outfit_hex`, `accessories` (`string[]`), `signature_feature` (1–2 unmistakable traits).

---

### Trigger 2A — Procedural Code Rig (`EXPORT_CODE_RIG`)

Use `createPhotoChibiTexture` + `createThreeStandee` (`references/three-chibi-standee.js`):
- Draws a `512×640` `THREE.CanvasTexture` with `#fdf2df` die-cut sticker rim, `#3b2a26` dark outline, all 9 expressions, 8 Hz speaking mouth-cycle (`speakClosed`, `speakHalf`, `speakOpen`, `speakGrin`), and 7 limb/stance poses (`idle`, `point`, `handsUp`, `hips`, `think`, `wave`, `run`).
- Mounts onto `PlaneGeometry` pivoted at `y = 0` with `alphaTest: 0.45` and `castShadow = true`.

---

### Trigger 2B — PNG Sprite + Dynamic 3D Overlay (`EXPORT_PNG_SPRITE`)

1. Generate a front-facing chibi illustration on a solid `#00FF00` chroma-key background.
2. Strip the green background to transparent RGBA PNG and add a `#fdf2df` die-cut sticker border:
   ```sh
   python3 references/cutout_sticker.py input.png output-sticker.png --border 14
   ```
3. Load `output-sticker.png` via `THREE.TextureLoader` using `createPngStandeeWithOverlay()` (`references/three-chibi-standee.js`), which attaches a dynamic Canvas2D mouth/blink overlay plane (`z + 0.015`) in 3D space for 8 Hz lip-sync and idle blinking.

---

### Trigger 3 — Handoff (`HANDOFF`)

Emit the locked `character-bible.json` entry (`sframe-character-bible`) and the Three.js standee setup snippet (including `dispose()`) for `sframe-chibi-story` or `sframe-halfway-animated`.
