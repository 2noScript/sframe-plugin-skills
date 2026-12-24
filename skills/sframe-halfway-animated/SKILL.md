---
name: sframe-halfway-animated
description: Use specifically for flat puppet standees and vertical VFX. Create theme-agnostic Hybrid 2D/3D Puppet & VFX Shorts Comps in SFrame (9:16 1080×1920) using `three@0.185.0` + `gsap@3.13.0`, cel-shaded 3D sets with cast shadows, expressive 2D puppet standees, Ben-Day halftone & navy speed-line cutaways, towering energy VFX, and 1-word kinetic captions.
---

When delivering a Comp, read the system `comp` skill via `sframe skills path comp --json`. Start with `sframe comp init` and keep its Clip API 1 HTML, pinned SDK and stylesheet. Export `SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })` as the default module definition. Keep each placement’s state in the return value of `mount`. Drive `renderFrame({ state, timeTicks, params })` from source time. Run `sframe fingerprint <directory>` and `sframe validate-comp <directory> --json` before preview.

For Chibi with a rotating sculpted head, drawn features and toon shading, resolve the enabled `sframe-chibi-story` skill instead. The standees, frame ratio and caption rules below apply to this puppet Shorts format only.

# Hybrid 2D/3D Puppet & VFX Shorts (`sframe-halfway-animated`)

Use this skill to produce high-retention 45–75s vertical (`1080×1920`, 9:16) animated explainer, matchup, or comedy-debate Shorts for **any genre** (anime/game matchups, tech/coding metaphors, history/lore explainers, sci-fi/fantasy skits, or everyday debates), powered by `three@0.185.0` + `gsap@3.13.0`.

Resolve the system Comp contract with `sframe skills path comp --json`.

## 1. Customizable Slots & Genre Adaptation

| Slot | Required | Adaptation Examples |
| --- | --- | --- |
| `arena_set` | Yes | Twilight 3D street with storefronts/streetlights, ruined city, office cubicles, martial-arts dojo, or deep-space deck |
| `fighters_or_cast` | Yes | 2–3 puppet standees (`1:2–1:3` chibi or `~3.5–4` heads tall stylized) with distinct silhouettes, outfits, and props |
| `signature_props_vfx` | Yes | Towering energy pillar + sparkles, glowing data/code orbs, lightning arcs, shockwaves, or comedic speech props |
| `cutaway_mode` | Yes | `#0A0E2A` navy speed-line tactical diagram, `#E8DEC8` Ben-Day halftone comic panel with angled red ribbon, or horizontal split-panel insert |
| `ending_punchline` | Yes | KO/victory pose, twist reveal, or direct debate question for comments |

## 2. Hybrid 2D/3D Art Direction

- **True 3D Cel-Shaded Set (`three@0.185.0`, `references/set-3d.js`)**:
  - Use `createCelSet(scene, theme)` to build perspective 3D environments (ground plane with `receiveShadow = true`, perspective lane markings, buildings with emissive window glow, streetlights, and atmospheric fog) and `createStandee2D(tex, width, height, x, z)` to mount 2D puppet `CanvasTexture` planes with `castShadow = true`.
  - Use `CAMERA_SHOTS` presets (`wideTwoShot`, `mediumFocus`, `pulledBackPillar` — pulled-back wide 3D camera for towering vertical VFX pillars) driven by `gsap.timeline({ paused: true }).seek(seconds)` + `dispose({ state })`.
- **2D Puppet Standees** (`references/puppet-rig.js`):
  - Support both **chibi (`1:2–1:3` head-to-body)** and **tall stylized (`~3.5–4` heads tall)** proportions, with crisp `2–3px` (`6–10px` at 1080p) `#111111` outlines, flat cel fills + minimal 2-tone shadows, and swappable poses (`idle`, `guard`, `dash`, `charge`, `strike`, `ko`) & expressions (`focus`, `smirk`, `shock`, `rage`).
- **Enhanced Comic & Tactical Cutaways**:
  - **Vintage Comic Cutaway**: `#E8DEC8` aged paper with Ben-Day halftone dots, cream mat + double `#111111` borders, and an **angled red ribbon** (`-4°`) carrying a bold gradient display title (`drawHalftonePanel`).
  - **Navy Speed-Line Cutaway**: `#0A0E2A` backdrop with radiating speed lines and glowing white stick-figure diagrams (`drawNavySpeedCutaway`).
  - **Manga Split-Panel Insert**: White-framed horizontal strip (`18–26%` height) for eye glares, hand seals, or reaction closeups (`drawSplitPanel`).
- **Towering Energy Pillar & Additive VFX**:
  - Pair muted/desaturated sets with high-saturation `THREE.AdditiveBlending` orbs and **towering vertical energy pillars** (`drawEnergyPillar` — jagged high-contrast silhouette + seeded white sparkle particles).

## 3. 9:16 Layout, 18% Bottom Safe Zone & 1-Word Captions

- **18% Bottom Safe-Zone Rule**: Keep primary action in the middle `55%` band and place captions at **`bottom: 24%–26%`** (above the bottom 18% Shorts UI and clear of right-side action buttons). Add shallow-DoF blurred foreground silhouettes at bottom corners for depth.
- **1-Word-at-a-Time Kinetic Captions** (`references/battle-camera.js`):
  - Centered, bold **ALL-CAPS** white sans-serif (`font: 900 clamp(38px, 8vw, 86px)/1.05 "Montserrat", "Arial Black", system-ui, sans-serif`) with thick `#0d0d0d` outline (`-webkit-text-stroke: 0.16em #0d0d0d; paint-order: stroke fill;`) and `easeOutExpo` pop-in scale per word.

## 4. Third-Party Libraries (`three@0.185.0` + `gsap@3.13.0`) & Motion

Load `gsap@3.13.0` and `three@0.185.0` from pinned HTTPS CDN URLs with SHA-256 SRI in `<head>`:

```html
<head>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"
          integrity="sha256-lsAbgfRKMpDitFMvVeLJU0sq3EMnOhnzdWsstB8P0LY="
          crossorigin="anonymous"></script>
  <script type="importmap">
    {
      "imports": {
        "three": "https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js"
      },
      "integrity": {
        "https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js": "sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=",
        "https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js": "sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8="
      }
    }
  </script>
</head>
```

- **Three.js Rules**: Do **not** assign `renderer.outputColorSpace` (read-only in SFrame's worker). Dispose all geometries, materials, textures, and `renderer` in `dispose({ state })`.
- **Deterministic GSAP Choreography**: Build `const tl = gsap.timeline({ paused: true })` inside `mount`, then call `tl.seek(seconds)` in `renderFrame({ state, timeTicks, params })` (`tl.kill()` in `dispose({ state })`). Pair with `impactShake()` for hits.
- **3-Act Pacing (45–75s)**: `Act 1 Setup (0–15%)` -> `Act 2 Escalation + Cutaways (15–80%)` -> `Act 3 Finisher & Debate Hook (80–100%)`.

## 5. Narration, Procedural SFX & Validation

1. **Narration**: Synthesize continuous narration via `sframe audio synthesize`, align 1-word `WORD_CUES` (`references/cues-schema.js`).
2. **BGM & SFX (`sframe sound`)**: Validate (`sframe sound validate`) and render (`sframe sound render`) stereo 48kHz WAVs from `references/sound-recipes/` (adapting names/moods to the story).
3. **Verify**:
```sh
node --check animation.js
sframe fingerprint <package-dir>
sframe validate-comp <package-dir> --json
```
