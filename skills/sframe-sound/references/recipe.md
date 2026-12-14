# Procedural music and sound effects

Create a JSON recipe with `schema_version: 1`, `duration_seconds` (0.01–600), `sample_rate` (44100 or 48000), a fixed integer `seed`, and 1–512 `layers`. Every layer needs `start_seconds`, `duration_seconds`, `gain` (0–1), `pan` (-1–1), `attack_seconds`, and `release_seconds`. Layer timing must fit in the full duration. `tone` adds `frequency_hz` and `waveform` (`sine`, `triangle`, `saw`, `square`); `noise` adds `color` (`white`, `brown`); `rain` adds `surface` (`leaves`, `roof`, `ground`) and `density` (0–1). Layer two or more tones to make notes and chords. For rain, choose `rain` rather than plain noise and combine two layers at different pan positions. This produces synthesized sound, not a field recording or realistic instruments.

For example, a one-second A4 tone uses this recipe:

```json
{"schema_version":1,"duration_seconds":1,"sample_rate":48000,"seed":7,"layers":[{"kind":"tone","start_seconds":0,"duration_seconds":1,"frequency_hz":440,"waveform":"sine","gain":0.25,"pan":0,"attack_seconds":0.02,"release_seconds":0.2}]}
```

Keep the recipe with the project when it should be editable later. SFrame writes a 16-bit stereo WAV and streams samples to disk without holding the whole file in memory. Use modest gains when layering to avoid clipping.

CLI: `sframe sound validate <recipe.json> --json`, then `sframe sound render <recipe.json> --output <new.wav> --json`. Import with `sframe library import <project> <new.wav> --json` when needed. The output path must not exist.

Editor MCP: call `sframe_audio_generate_sound` with `session_id`, `expected_revision`, a fresh UUID `operation_id`, `name`, and `spec` containing the same recipe. It returns `job_id`. Poll `sframe_audio_sound_status` using `session_id` and `job_id`; a completed result returns `source`, `name`, `duration_ticks`, and `revision`. Use `sframe_audio_sound_cancel` to stop a running job. Generation adds a Library Audio source only. Place it on the Timeline in a separate edit after reading the current revision. Repeating the same operation ID with the same payload returns the original job.
