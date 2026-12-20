---
name: sframe-director-cinematography
description: Trigger-driven AI Cinematographer for SFrame. Converts `script-plan.json` + `character-bible.json` into a frame-accurate `shot-list.json` and deterministic `gsap`/`three` camera rig (`Wide`, `OTS`, `CU`, `ECU`, `LowAngle`, `DutchTilt`, `whipPan`, `matchCut`, lighting mood presets, and 1.5–3s retention cut pacing).
---

When delivering a Comp, read the system `comp` skill via `sframe skills path comp --json`. Start with `sframe comp init` and keep its Clip API 1 HTML, pinned SDK and stylesheet. Export `SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })` as the default module definition. Keep each placement’s state in the return value of `mount`. Drive `renderFrame({ state, timeTicks, params })` from source time. Run `sframe fingerprint <directory>` and `sframe validate-comp <directory> --json` before preview.

# AI Director & Cinematography (`sframe-director-cinematography`)

Use this skill after `script-plan.json` and `character-bible.json` are ready to turn dialogue beats into cinematic, high-retention 3D/2.5D camera choreography without static "talking-head" holds.

## AI Trigger Levels (Stages 1 → 4)

| Trigger | Fires When | Output |
| --- | --- | --- |
| **1. `PACING_BREAKDOWN`** | `script-plan.json` exists | Split every `1.5–3.0s` into distinct shot cuts |
| **2. `SHOT_ASSIGNMENT`** | Beats are split | Assign framing (`Wide`, `OTS`, `CU`, `ECU`, `LowAngle`, `DutchTilt`) + transitions (`hardCut`, `whipPan`, `matchCut`) |
| **3. `LIGHTING_MOOD`** | Sets are assigned | Apply mood lighting (`daylight`, `twilight`, `night_lantern`, `dream_crimson`, `battle_neon`) |
| **4. `COMPILE_RIG`** | `shot-list.json` is valid | Build deterministic `gsap.timeline({ paused: true }).seek(seconds)` driving `THREE.PerspectiveCamera` (`references/camera-director.js`) |

---

### Trigger 1 & 2 — Retention Cut Pacing & Shot Vocabulary (`PACING_BREAKDOWN` → `SHOT_ASSIGNMENT`)

Never hold a static camera for more than `3.0s`. Alternate framing across adjacent cuts (`Wide` → `OTS` → `CU` → `DutchTilt` reaction):

- **`Wide`**: High-angle or pulled-back establishing (`z ≈ 5.2–7.4`).
- **`OTS` (Over-the-Shoulder)**: Dialogue framing with listener silhouette in foreground edge.
- **`CU` / `ECU`**: Snap punch-in (`easeOutBack` / `expo.out`) to face/eyes on punchlines (`z ≈ 1.65–2.4`).
- **`LowAngle`**: Heroic or intimidating upward tilt (`y ≈ 1.25`, `lookY > y`).
- **`DutchTilt`**: ±5°–9° (`±0.09–0.16 rad`) roll on comedic twists, shock, or battle clashes.
- **`whipPan` & `matchCut`**: Fast `0.16–0.22s` lateral/zoom whip between sets, or matching subject screen-X across a cut.

### Trigger 3 & 4 — Mood Lighting & Deterministic Rig (`LIGHTING_MOOD` → `COMPILE_RIG`)

Conform `shot-list.json` to `references/shot-list.schema.json`. Use `references/camera-director.js` (`SHOT_PRESETS`, `MOOD_LIGHTS`, `buildDirectorTimeline`, `applyMoodLighting`) inside `mount`, and evaluate via `tl.seek(seconds)` in `renderFrame({ state, timeTicks, params })`.
