---
name: sframe-sound
description: Create or revise procedural sound effects, ambience, and simple music with SFrame's sound recipe and CLI. Use for requests such as rain, footsteps, wind, knocks, tones, or a soundtrack made from code; use the media skill for recorded audio and speech.
---

# Create sound with SFrame

Turn the requested sound into a version 1 JSON recipe, then render it with `sframe sound`. Keep the recipe next to the output when the user may revise the sound later. This skill creates audio assets; use [sframe-media](../sframe-media/SKILL.md) to import or place them, and [sframe-edit](../sframe-edit/SKILL.md) for a live Editor Timeline.

1. Identify the audible event, duration, rhythm, apparent distance, surface, and whether it must loop or end naturally. Use the [sound catalog](references/sound-catalog.md) to select supported layers. Start with the [rain](assets/rain-leaves.json) or [footsteps](assets/footsteps.json) recipe when appropriate; adapt its timing and gains to the brief.
2. Follow the [recipe contract](references/recipe.md): every layer needs explicit timing, gain, pan, attack, and release. Use a fixed `seed` so a revision can be compared against the previous render. Split a long sequence into intentional events instead of one uninterrupted noise layer.
3. Run `sframe sound validate <recipe.json> --json`. Fix any reported schema or timing error. Render to a **new** path with `sframe sound render <recipe.json> --output <new.wav> --json`; SFrame does not overwrite an existing file.
4. Listen to the WAV at the requested scale. Check the beginning, loudest overlap, and ending; adjust the recipe and render to a new path if the sound is too weak, harsh, clipped, or unlike the requested event. A passing validator proves the recipe is valid, not that the sound is convincing.
5. Return the recipe and WAV paths. Import with `sframe library import <project> <new.wav> --json` when the user wants it in a project. Put it on the Timeline or into a Comp only when requested.

For an open Editor project with MCP Edit access, use `sframe_audio_generate_sound` with the same recipe in `spec`, then poll `sframe_audio_sound_status` using the returned `job_id`. It adds a Library source when complete; Timeline placement is a separate edit. Read the MCP fields and cancellation rules in the [recipe contract](references/recipe.md).

The current renderer offers `rain`, `noise`, and fixed-frequency `tone` layers. It can approximate footsteps and other effects by arranging short bursts, but cannot faithfully synthesize natural animal calls, spoken words, or recorded instruments. Use actual recorded assets or a suitable provider when the brief requires those sounds. Do not label an approximation as a realistic recording.
