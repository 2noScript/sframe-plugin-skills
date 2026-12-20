---
name: sframe-chibi-story
description: Create Pro-grade 3D paper-cutout chibi storytelling Comps in SFrame (`quá Siêu` style) with expressive facial acting, 8 Hz speaking lip-sync, idle blinking, limb/stance gestures, 4-layer 3D diorama staging, cinematic camera grammar, multi-voice VieNeu narration, and procedural `sframe sound` BGM/SFX.
---

When delivering a Comp, read the system `comp` skill via `sframe skills path comp --json`. Start with `sframe comp init` and keep its Clip API 1 HTML, pinned SDK and stylesheet. Export `SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })` as the default module definition. Keep each placement’s state in the return value of `mount`. Drive `renderFrame({ state, timeTicks, params })` from source time. Run `sframe fingerprint <directory>` and `sframe validate-comp <directory> --json` before preview.

# Pro 3D Paper-Cutout Chibi Storytelling (`sframe-chibi-story`)

Use this skill to build lively, cinematic Vietnamese chibi storytelling Comps (9:16 `1080×1920` or 16:9 `960×540`) in a **4-layer 3D perspective diorama** populated by **crisp 2D paper-cutout chibi standee sprites**.

For template `150` (`vietnamese-chibi-village-story`) and Comp package rules, resolve the system Comp skill with `sframe skills path comp --json`.

## 1. Crispness, Character & Standee Art Spec

- **Crispness & Paper Craftsmanship**: Render character standees on high-res `512×640+` `THREE.CanvasTexture` canvases with `tex.anisotropy = 4`, `tex.colorSpace = THREE.SRGBColorSpace`, subtle `paperkit-3d` paper grain, and grounded contact shadows (`castShadow = true` onto `receiveShadow = true` floors).
- **3-Pass Sticker-Cutout Pipeline** (`rim` -> `border` -> `art` in `references/chibi-standees.js`):
  - Outer dark rim `#3b2a26` (`lineWidth: 34`), thick cream die-cut border `#fdf2df` (`lineWidth: 24`), inner dark-brown linework `#3b2a26` (`lineWidth: 7–9`).
- **Proportions & Palette**: Wide rounded-square marshmallow head (`216×206`, radius `68`), pale lavender-cream skin `#ece7f0`, dark-brown hair `#3b2a26` (side ear-flaps, boy cowlick, or top bun with ribbon/headband), simple A-line tunic with front buttons.
- **9 Core Facial Expressions**: `neutral`, `happy`, `shock`, `panic`, `smug`, `annoyed`, `scheming`, `blush`, `worried`.
- **Speaking Lip-Sync (8 Hz), Idle Blinking & Listener Gaze**:
  - Active `speaker` cycles `speakClosed` -> `speakHalf` -> `speakOpen` -> `speakGrin` at `Math.floor(s * 8.0) % 4` with brow lifts and syllable bobbing (`speakingState()` in `references/camera-and-acting.js`).
  - Idle listeners run a deterministic 2.5–4s blink cycle (`isBlinking(s, seed)`) and slight head-turn/gaze toward the speaker so no character ever looks frozen.
- **7 Limb & Stance Poses + Held Props**:
  - `idle`, `point` (gesturing while speaking), `handsUp` (shock/panic), `hips` (smug/annoyed), `think` (hand on chin), `wave` (greeting/closing), `run` (kicked-up feet when bouncing/rolling).
  - Attach carried props (chalk, lantern, letter) to hand-relative offsets so they move and tilt in the same coordinate frame.
- **Pop-Out Emotion Icons & Spring Pops**:
  - `256×256` icons (`exclaim` `!?`, `sweat`, `stress`, `sparkle`) + `squashPop(s, beatTimes)` overshoot on every beat/expression swap, forward Z-lean when speaking, and backward recoil on `shock`/`panic`.

## 2. Pro 4-Layer 3D Set Dressing & Atmosphere

- **Renderer & Imports**: `three@0.185.0` + `paperkit-3d` with pinned HTTPS CDN URLs and SHA-256 SRI in `index.html`. Enable `PCFSoftShadowMap`. Do **not** assign `renderer.outputColorSpace` (read-only in SFrame's worker).
- **4-Layer Depth Stack**:
  1. **Foreground**: Framing silhouettes / desk edges near the lens for depth parallax.
  2. **Midground Hero**: Chibi standees + 3D interactive props (desks, wedding bed, boat, lanterns) casting soft shadows.
  3. **Architectural Midground/Background**: Wood plank floor with perspective seams, yellow-cream + mint-teal `#5da89b` dado walls, chalkboard, windows with diagonal translucent sunlight cones.
  4. **Far Horizon**: Sky gradient + `paperkit-3d` folded `makeCard` hills/mountains/village rooftops.
- **Atmosphere Particles**: Compute dust motes in sunbeams, floating petals/sparkles, or diagonal rain streaks purely from `timeTicks` + seeded hashes (never accumulate per-frame deltas).

## 3. Cinematic Chibi Camera Grammar & Story Pacing

- **Story-Beat Pacing Template**: `Hook (0–3s)` -> `Setup` -> `Inciting Twist` -> `Comedic / Dream Climax` -> `Warm Closing`.
- **Camera Moves** (deterministic from `timeTicks` in `references/camera-and-acting.js`):
  - **High-angle wide establishing** (`y ≈ 4.5`) panning down over 3D rows.
  - **Rule-of-thirds & Over-the-Shoulder (OTS)** dialogue framing between speaker and listener.
  - **Whip-pan / snap-zoom punch-in** (`easeOutBack`) to face closeup on punchlines.
  - **Dutch tilts** (`±5°–9°`) on comedic/tense beats + **shock micro-shake** (`Math.sin(s * 52) * 0.032 * Math.exp(-dt * 1.8)`).
  - **Scene transition stingers**: Crisp `0.10–0.15s` card-wipe or flash stinger between major acts.
- **Cleanup**: Dispose all geometries, materials, textures, and `renderer` in `dispose({ state })`.

## 4. Multi-Voice Narration & Procedural Audio (`sframe audio` + `sframe sound`)

1. **Multi-Voice Dialogue**: Create/list profiles (`sframe audio profiles`), synthesize each line separately (`sframe audio synthesize --profile-id <id> --language vi ...`), and wire non-overlapping `<audio>` cues in `index.html` with speaker-keyed `CUES` (`references/cues-schema.js`) + `phu-de.srt`.
2. **Procedural BGM & SFX (`sframe sound`)**: Author JSON recipes (`references/sound-recipes/`), validate with `sframe sound validate <recipe.json> --json`, and render stereo 48kHz WAVs with `sframe sound render <recipe.json> --output audio/<name>.wav --json`. Keep BGM ducked (`gain: 0.016–0.026`) under dialogue.

## 5. Comp Validation

```sh
node --check animation.js
sframe fingerprint <package-dir>
sframe validate-comp <package-dir> --json
```
