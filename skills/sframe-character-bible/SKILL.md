---
name: sframe-character-bible
description: Trigger-driven Character & Set Consistency Bible for SFrame multi-scene films and episodic series. Locks proportions, hex palettes, outfits, expression sheets, limb/pose rigs, held props, and recurring set anchors into `character-bible.json`.
---

When delivering a Comp, read the system `comp` skill via `sframe skills path comp --json`. Start with `sframe comp init` and keep its Clip API 1 HTML, pinned SDK and stylesheet. Export `SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })` as the default module definition. Keep each placement’s state in the return value of `mount`. Drive `renderFrame({ state, timeTicks, params })` from source time. Run `sframe fingerprint <directory>` and `sframe validate-comp <directory> --json` before preview.

# Character & Set Consistency Bible (`sframe-character-bible`)

Use this skill whenever a project has recurring characters or locations across multiple shots, scenes, or episodes. It prevents visual drift ("character changing face/outfit between cuts") by emitting a locked `character-bible.json` before animation begins.

## AI Trigger Levels (Stages 1 → 4)

| Trigger | Fires When | Output |
| --- | --- | --- |
| **1. `LOCK_CAST`** | `script-plan.json` or cast list exists | Character sheets (`proportions`, `palette`, `outfits`, `expressions`, `poses`, `held_props`) |
| **2. `LOCK_SETS`** | Scenes/locations are defined | Recurring 3D/2D set anchors (`ground`, `walls`, `landmarks`, `lighting_key`) |
| **3. `DIFF_CHECK`** | Adding a new scene or episode | Verify new props/outfits against `character-bible.json` invariants |
| **4. `HANDOFF`** | Bible is locked | Pass `character-bible.json` to `sframe-director-cinematography` or visual skill |

---

### Trigger 1 — Lock Cast (`LOCK_CAST`)

For each character in `cast[]`, lock:
- **`style_mode`**: `"chibi_standee"` (`1:1`–`1:2`), `"puppet_tall"` (`3.5–4` heads), or `"svg_rig"`.
- **`outline_and_rim`**: Exact stroke weight & hex (`#3b2a26` inner, `#fdf2df` cutout rim, or `#111111` comic ink).
- **`palette`**: Locked hex codes (`skin`, `hair`, `primary_outfit`, `accent`, `blush`).
- **`expressions`**: Approved list of expression keys (`happy`, `shock`, `panic`, `smug`, `annoyed`, `scheming`, `blush`, `worried`, `speaking`).
- **`poses` & `held_props`**: Approved limb poses (`idle`, `point`, `handsUp`, `hips`, `think`, `wave`, `run`) and prop attachments (`chalk`, `lantern`, `laptop`, `sword`) with hand-relative offsets.

### Trigger 2 — Lock Recurring Sets (`LOCK_SETS`)

For each recurring location (`classroom`, `village_street`, `twilight_alley`, `dojo`):
- Lock **spatial landmarks** (e.g. chalkboard at `z = -5.12`, `CAFE`/`CODE` storefront signs, crosswalk spacing) and **material hexes** so cuts back to the same location remain 100% recognizable.

### Trigger 3 & 4 — Diff Check & Handoff (`DIFF_CHECK` → `HANDOFF`)

Conform to `references/character-bible.schema.json` (see `references/example-character-bible.json`). Validate with `jq . character-bible.json` before passing to `sframe-director-cinematography`.
