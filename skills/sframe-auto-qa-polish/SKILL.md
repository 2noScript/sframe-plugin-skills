---
name: sframe-auto-qa-polish
description: "Trigger-driven pre-render QA & polish workflow for SFrame Comps: validates syntax/fingerprint/contract (`CONTRACT`), inspects multi-timestamp snapshots and A->B->A seek determinism (`SEEK_AND_SNAPSHOT`), checks 9:16 Shorts safe-zone, caption-over-face collisions, and 16:9 Library framing (`SAFEZONE_AND_LAYOUT`), audits WAV existence, dialogue overlap, and Voice/BGM/SFX dB balance (`AUDIO_BALANCE`), and iterates fixes before approving `sframe render` (`FIX_AND_RENDER`)."
---

When delivering a Comp, read the system `comp` skill via `sframe skills path comp --json`. Start with `sframe comp init` and keep its Clip API 1 HTML, pinned SDK and stylesheet. Export `SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })` as the default module definition. Keep each placement’s state in the return value of `mount`. Drive `renderFrame({ state, timeTicks, params })` from source time. Run `sframe fingerprint <directory>` and `sframe validate-comp <directory> --json` before preview.

# Auto-QA & Polish Workflow (`sframe-auto-qa-polish`)

Use this skill after authoring or editing any SFrame Comp and **before** running a final `sframe render`. Execute each trigger in order against the machine-readable thresholds in `references/qa-checklist.json`. Do not approve `sframe render` until all blocking triggers pass.

## AI Trigger Levels (Stages 1 → 5)

| Trigger | Fires When | Primary Checks / Tools | Pass Gate |
| --- | --- | --- | --- |
| **1. `CONTRACT`** | Comp code or manifest is created/edited | `node --check`, `sframe fingerprint`, `sframe validate-comp --json` | Zero syntax, hash, or schema errors |
| **2. `SEEK_AND_SNAPSHOT`** | Contract passes and visual frames need review | `sframe snapshot` (`0s`, pre/post-cuts, peaks, end) + `A -> B -> A` | Clean cuts, no artifacts, deterministic seek |
| **3. `SAFEZONE_AND_LAYOUT`** | Snapshots are captured for 9:16 or 16:9 | 9:16 `18%` bottom safe-zone, caption-vs-face, 16:9 hero framing | Zero UI/caption collisions or clipped subjects |
| **4. `AUDIO_BALANCE`** | Comp includes dialogue, BGM, or SFX | `references/qa-audio-check.mjs` + cue timeline overlap check | All WAVs exist, no overlap, BGM `-14..-20 dB` |
| **5. `FIX_AND_RENDER`** | Any trigger fails or all checks pass | Report exact frame/line, fix, re-verify, then `sframe render` | Re-run failed triggers to green before render |

---

### Trigger 1 — Contract & Determinism (`CONTRACT`)

Run the three mandatory Comp validation commands from the project root:

```sh
node --check <comp-dir>/animation.js
sframe fingerprint <comp-dir>
sframe validate-comp <comp-dir> --json
```

Also verify determinism and lifecycle hygiene in `animation.js`:
- All animation, camera, and particle math is derived strictly from `timeTicks` or elapsed seconds (no per-frame delta accumulation).
- `dispose({ state })` cleans up all Three.js geometries, materials, textures, and `renderer`.
- `renderer.outputColorSpace` is never assigned (read-only in SFrame's worker).

---

### Trigger 2 — Seek & Snapshot Inspection (`SEEK_AND_SNAPSHOT`)

Capture PNG frames with `sframe snapshot` and inspect them visually:

1. **Key Frame Coverage**:
   - **`0s`**: Opening hook / Library thumbnail frame is crisp and populated (never blank).
   - **Pre-cut & Post-cut** (`cut_s - 0.05s` and `cut_s + 0.05s`): Verify clean transitions with no half-faded z-fighting or popped props.
   - **Dialogue Peaks**: Midpoints of climax/reaction lines — confirm active speaker mouth/expression state and listener gaze.
   - **End Frame** (`duration_s - 0.05s`): Confirm final pose, CTA/ending card, and no premature fade-out.
2. **Seek Determinism (`A -> B -> A`)**:
   - Capture frame at timestamp `A` (e.g., `2.5s`), seek to a distant timestamp `B` (e.g., `12.0s`), then seek back to `A`.
   - Compare `A1` vs `A2` (`max_pixel_diff_ratio <= 0.001` in `references/qa-checklist.json`). Any drift indicates stateful frame-delta accumulation.

---

### Trigger 3 — Safe-Zone & Layout Audit (`SAFEZONE_AND_LAYOUT`)

Inspect snapshots against target aspect ratios:

- **9:16 Shorts (`1080×1920`)**:
  - Keep captions, subtitles, and key props **above the bottom `18%` (`346px`)** Shorts UI safe-zone and clear of the top `10%` and right `140px` action rail.
  - **Zero Caption-over-Face Collisions**: Subtitles/captions must never occlude character eyes/mouths; raise caption box or shift camera framing if they overlap.
- **16:9 Library Preview (`960×540`)**:
  - Hero character(s) and primary set anchor must be clearly visible at `0s` with at least `5%` edge margin and no clipped heads or props.

---

### Trigger 4 — Audio Existence, Overlap & Balance (`AUDIO_BALANCE`)

Run the reusable audio QA script from this skill's `references/` directory:

```sh
node references/qa-audio-check.mjs <comp-dir> --json
```

Verify all four conditions:
1. **WAV Existence**: Every `<audio src="...">` in `index.html` resolves to an existing, valid PCM/float WAV file.
2. **Non-Overlapping Dialogue**: Check `CUES` / `script-plan.json` timestamps so consecutive dialogue lines never overlap (`gap >= 0.05s`).
3. **Voice vs BGM/SFX Balance**:
   - **Voice**: Crisp and intelligible (no clipping `< -0.1 dBFS`, RMS typically `-24` to `-10 dBFS`).
   - **BGM**: Ducked **`-14` to `-20 dB`** below average voice RMS so narration stays front-and-center.
   - **SFX**: Clear punch (`peak >= -18 dBFS`) without clipping (`peak < -0.1 dBFS`).

---

### Trigger 5 — Report, Fix, Re-Verify & Render (`FIX_AND_RENDER`)

When any check in Triggers 1–4 fails:
1. **Report Exact Failing Coordinates**: Log `[trigger | severity | file:line or time_s/frame | expected | actual | fix]`.
2. **Apply Targeted Fix**: Edit `animation.js`, `index.html`, `CUES`, or re-render `sframe sound` / `sframe audio` assets.
3. **Re-Verify**: Re-run the failed trigger(s) **and** Trigger 1 (`CONTRACT`) after the last edit.
4. **Approve Render**: Only when all blocking triggers pass, approve and run:

```sh
sframe render <comp-dir> --output <out.mp4>
```
