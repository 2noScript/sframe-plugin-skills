---
name: sframe-script-casting
description: "Trigger-driven pre-production pipeline for SFrame stories and Shorts: turns an idea into a beat-structured script (`SCRIPT`), extracts settings (`settings[]`), tiered cast (`lead`/`supporting`/`extra` with `visual_design`), and props (`props[]`) (`CAST`), casts or clones VieNeu voices per character (`VOICE_CASTING` / `CLONE_VOICE`), designs procedural BGM/SFX (`AUDIO_DESIGN`), and emits `script-plan.json` (`HANDOFF`)."
---

When delivering a Comp, read the system `comp` skill via `sframe skills path comp --json`. Start with `sframe comp init` and keep its Clip API 1 HTML, pinned SDK and stylesheet. Export `SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })` as the default module definition. Keep each placement’s state in the return value of `mount`. Drive `renderFrame({ state, timeTicks, params })` from source time. Run `sframe fingerprint <directory>` and `sframe validate-comp <directory> --json` before preview.

# Script, World, Casting, Props & Voice Pre-Production (`sframe-script-casting`)

Use this skill whenever a user gives a story idea, topic, or dialogue prompt and needs complete, structured pre-production before animating a Comp. Execute each stage **only when its trigger fires**, and stop early if the user only requested that stage.

## AI Trigger Levels (Stages 1 → 5)

| Trigger | Fires When | Output Artifact | Stop Gate |
| --- | --- | --- | --- |
| **1. `SCRIPT`** | User gives an idea, topic, or "write a script" | 5 beats + `lines[]` | Stop if user only asked for a script |
| **2. `CAST`** | Script exists and world/cast/props are needed | `settings[]` + tiered `cast[]` (`visual_design`) + `props[]` | Stop if user only asked for pre-prod breakdown |
| **3. `VOICE_CASTING`** | Audio/narration/dubbing is requested | Per-character `voice` + `line-*.wav` | Fires `CLONE_VOICE` if any role lacks a voice |
| **4. `AUDIO_DESIGN`** | BGM or SFX are needed | `bgm.json` + `sfx-*.json` -> `.wav` | Keep BGM ducked under dialogue |
| **5. `HANDOFF`** | Ready for visual Comp animation | `script-plan.json` | Route to `sframe-character-bible`, `sframe-chibi-story`, or `sframe-halfway-animated` |

---

### Trigger 1 — Idea/Prompt → Script (`SCRIPT`)

Break the topic into **5 story beats**:
1. **Hook (`0–3s`)**: Immediate question, contrast, or visual surprise.
2. **Setup**: Establish location, cast, and normal routine.
3. **Twist**: Inciting announcement, counter-argument, or conflict.
4. **Climax**: Comedic/dream peak, energy clash, or emotional turning point.
5. **Ending**: Warm resolution or comment-bait debate question.

Emit numbered `lines[]`, each with `id`, `beat` (`"hook" | "setup" | "twist" | "climax" | "ending"`), `setting_id`, `transition_in` (`"cut" | "flash" | "whip_pan" | "dissolve" | "card_wipe"`), `speaker`, `text`, `emotion`, `action`, `camera_hint`.

---

### Trigger 2 — Settings, Tiered Cast & Props (`CAST`)

1. **Settings / Environments (`settings[]`)**:
   - Extract every location with `id`, `name`, `scene_type` (`"interior" | "exterior" | "dream_fantasy" | "cutaway_explainer" | "action_arena" | "establishing"`), `time_of_day` (`"day" | "sunset" | "night" | "rain"`), `hex_palette`, `lighting_mood`, `layers` (`foreground`, `midground`, `background`), and `ambient_cue`.
2. **Tiered Cast (`cast[]`)**:
   - Explicitly classify every character by **`tier`**:
     - `"lead"` (nhân vật chính — hero/protagonist/narrator)
     - `"supporting"` (nhân vật phụ — key foil, teacher, friend, rival)
     - `"extra"` (quần chúng — classmates, villagers, crowd reactors or background voices)
   - Include `id`, `name`, `tier`, `role`, `gender`, `tone_vibe`, `key_expressions`, and **`visual_design`** (`silhouette`, `outfit_accessories`, `hex_palette`, `signature_prop`, `visual_hook`).
3. **Props (`props[]`)**:
   - Extract all props by **`category`**:
     - `"hero"` (story-driving focal prop, e.g. wedding bed, glowing lantern, `囍` emblem)
     - `"held"` (character-attached prop with `owner_id`, e.g. chalk, ruler, notebook)
     - `"set"` (environmental dressing, e.g. 3D wooden desks, streetlights)
   - Include `id`, `name`, `category`, `owner_id` (if `held`), `hex_colors`, `visual_shape`, and `beats[]`.

---

### Trigger 3 — Voice Casting & Missing-Voice Gate (`VOICE_CASTING` / `CLONE_VOICE`)

1. List saved profiles: `sframe audio profiles list --json`
2. Assign a `voice` object (`profile_id`, `profile_name`, `provider`, `needs_clone`) to **every speaking character** (`lead`, `supporting`, and any speaking `extra`/crowd).
3. **Missing / Unsuitable Voice Trigger (`CLONE_VOICE`)**:
   - If any role has `needs_clone: true` (no suitable profile), clone a clean `4–15s` reference `.wav`:
     ```sh
     sframe audio profiles create --provider vieneu --gender <female|male> --name "<Role Name>" <ref.wav> --json
     ```
   - Test with `sframe audio synthesize`, then synthesize per-line `audio/line-01.wav`... with exact measured `start_s` and `duration_s`.

---

### Trigger 4 — BGM & SFX Design (`AUDIO_DESIGN`)

Map each beat to procedural stereo 48kHz WAVs via `sframe sound validate` + `sframe sound render` (`bgm.json` ducked at `gain: 0.016–0.026` + beat-synced `sfx-*.json`).

---

### Trigger 5 — Production Handoff (`HANDOFF`)

Emit `script-plan.json` conforming to `references/script-plan.schema.json` (see `references/example-script-plan.json`) and route to `sframe-character-bible` → `sframe-director-cinematography` → `sframe-chibi-story` / `sframe-halfway-animated` → `sframe-auto-qa-polish`.
